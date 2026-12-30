"""Reproduce the dealership case from the included synthetic CSVs. No network or packages."""
import argparse
import csv
import io
import json
import sqlite3
from collections import defaultdict
from decimal import Decimal as D
from pathlib import Path
from urllib.parse import urlsplit

BASE = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='verify published files without writing')
parser.add_argument('--database', action='store_true', help='also save a new local case.sqlite for querying')
args = parser.parse_args()
check = args.check
if check and args.database:
    parser.error('Use --check or --database separately')
db = sqlite3.connect(':memory:')
db.row_factory = sqlite3.Row
files = {}


def read(name):
    with (BASE / 'data' / (name + '.csv')).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


def load(name, key):
    rows = read(name)
    fields = list(rows[0])
    columns = [f + (' INTEGER' if f.endswith('_inr') or f.startswith('plan_') else ' TEXT')
               for f in fields]
    db.execute(f"CREATE TABLE {name} ({', '.join(columns)}, PRIMARY KEY ({key}))")
    db.executemany(f"INSERT INTO {name} VALUES ({', '.join('?' for _ in fields)})",
                   [[r[k] or None for k in fields] for r in rows])


def query(sql):
    return [dict(row) for row in db.execute(sql)]


def report(name, rows):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=list(rows[0]), lineterminator='\n')
    w.writeheader()
    w.writerows(rows)
    files['results/' + name + '.csv'] = buf.getvalue()
    return rows


def require(condition, message):
    if not condition:
        raise ValueError(message)


for table, pk in [('enquiries', 'enquiry_id'), ('orders', 'order_id'), ('finance', 'order_id'),
                  ('targets', 'month,outlet,model'), ('availability', 'day,outlet,model'),
                  ('prior_sales', 'month,outlet,model')]:
    load(table, pk)
db.execute('CREATE UNIQUE INDEX one_order ON orders(enquiry_id)')
require(not query('SELECT enquiry_id FROM orders EXCEPT SELECT enquiry_id FROM enquiries'),
        'Order without an enquiry')
require(not query('SELECT order_id FROM finance EXCEPT SELECT order_id FROM orders'),
        'Financial record without an order')
require(not query('SELECT * FROM orders WHERE cancelled_on IS NOT NULL AND delivered_on IS NOT NULL'),
        'Conflicting outcomes')
for name in ['cohort', 'ledger']:
    sql = (BASE / 'analysis' / (name + '.sql')).read_text(encoding='utf-8')
    db.execute(f'CREATE VIEW {name} AS ' + sql)
db.executescript((BASE / 'analysis' / 'leads.sql').read_text(encoding='utf-8'))
require(not query('SELECT * FROM v_leads WHERE stock_at_open IS NULL'), 'Missing daily availability')
metrics = ['leads', 'reached', 'qualified', 'drives', 'quoted', 'booked',
           'delivered', 'cancelled', 'pending', 'received']
sums = ', '.join('SUM(' + x + ') AS ' + x for x in metrics)
totals = query('SELECT ' + sums + ' FROM cohort')[0]
require(list(totals.values()) == [390, 352, 292, 215, 230, 98, 56, 21, 21, 70],
        'Enquiry reconciliation changed')
require(not query('SELECT * FROM cohort WHERE booked != delivered + cancelled + pending'),
        'Unreconciled bookings')
for field in ['outlet', 'channel', 'outlet, channel']:
    rows = query(f'SELECT {field}, {sums} FROM cohort GROUP BY {field} ORDER BY {field}')
    if field == 'outlet, channel':
        summary = report('outlet-source', rows)
    else:
        report('by-' + ('source' if field == 'channel' else field), rows)
sales = report('calendar-sales', query('SELECT * FROM ledger ORDER BY outlet,month'))
require(all(r['records'] == r['units'] for r in sales), 'Missing calendar finance entries')
require([sum(r[k] for r in sales) for k in ('units','planA','planB','revenue','contribution')]
        == [60, 60, 90, 45600000, 3000000], 'Calendar sales reconciliation changed')
bridge = report('delivery-bridge', query("""
    SELECT CASE WHEN opened_on < '2026-08-01' THEN 'Earlier enquiries'
                WHEN delivered_on <= date(opened_on,'+30 days') THEN 'Within 30 days'
                ELSE 'After 30 days' END AS origin,
           CASE WHEN delivered_on < '2026-11-01' THEN 'Aug-Oct' ELSE 'November' END AS period,
           count(*) AS units, count(f.net_realisation_inr) AS finance_matches
    FROM orders JOIN enquiries USING(enquiry_id) LEFT JOIN finance f USING(order_id)
    WHERE delivered_on BETWEEN '2026-08-01' AND '2026-11-30'
    GROUP BY 1,2 ORDER BY 1,2"""))
require([r['units'] for r in bridge] == [7,7,7,46,10], 'Delivery bridge changed')
overdue = report('overdue', query("""
    SELECT c.outlet, c.order_id, c.promised_on, c.overdueDays AS days_late,
           CASE WHEN o.allocated_on IS NULL AND o.funding='Loan' AND o.finance_cleared_on IS NULL
                     THEN 'Check allocation and loan'
                WHEN o.allocated_on IS NULL THEN 'Check allocation'
                WHEN o.funding='Loan' AND o.finance_cleared_on IS NULL THEN 'Check loan'
                ELSE 'Verify handover' END AS review
    FROM cohort c JOIN orders o USING(order_id)
    WHERE c.overdueDays > 0 ORDER BY days_late DESC, order_id"""))
require(len(overdue) == 7, 'Overdue queue changed')
require([r['days_late'] for r in overdue if r['outlet']=='T02'] == [80,71,43], 'T02 queue changed')
quotes = report('quotes', query("""
    SELECT CASE WHEN delivered THEN 'Delivered' WHEN cancelled THEN 'Cancelled'
                WHEN pending THEN 'Pending' WHEN e.lost_on <= c.deadline THEN 'Closed lost'
                ELSE 'Open quote' END AS status, count(*) AS enquiries
    FROM cohort c JOIN enquiries e USING(enquiry_id) WHERE quoted GROUP BY 1 ORDER BY 1"""))
require([r['enquiries'] for r in quotes] == [21,96,56,36,21], 'Quote outcomes changed')
months = report('cancellations', query("""
    SELECT month, CASE WHEN outlet='T01' THEN 'T01' ELSE 'Other outlets' END AS outlets,
           sum(booked) AS bookings, sum(cancelled) AS cancellations,
           round(100.0*sum(cancelled)/nullif(sum(booked),0),1) AS cancel_pct
    FROM cohort GROUP BY 1,2 ORDER BY 1,2"""))
require([r['cancellations'] for r in months] == [5,3,1,7,4,1], 'Monthly counts changed')
report('buyer-priorities', query("""
    SELECT e.preference, count(*) AS enquiries, sum(c.quoted) AS quoted, sum(c.booked) AS booked,
           sum(c.delivered) AS delivered, sum(c.cancelled) AS cancelled, sum(c.pending) AS pending
    FROM cohort c JOIN enquiries e USING(enquiry_id) GROUP BY 1 ORDER BY 1"""))
report('crm-queue', query("""
    SELECT CASE WHEN delivered_on IS NOT NULL THEN 'Owner care'
                WHEN cancelled_on IS NOT NULL THEN 'Closure'
                WHEN order_id IS NOT NULL THEN 'Overdue'
                WHEN lost_on IS NOT NULL THEN 'Closed'
                WHEN quote_on IS NOT NULL THEN 'Quote review'
                WHEN qualified_on IS NOT NULL THEN 'Qualified'
                WHEN contact_on IS NOT NULL THEN 'Contacted'
                ELSE 'Contact unknown' END AS queue, count(*) AS enquiries
    FROM enquiries LEFT JOIN orders USING(enquiry_id)
    WHERE opened_on BETWEEN '2026-08-01' AND '2026-10-31'
    GROUP BY 1 ORDER BY 1"""))
# A host can appear more than once per search. Count it once per query.
sample = read('search-results')
coverage = defaultdict(set)
require(len(sample)==90 and len({r['url'] for r in sample})==68, 'Search observations changed')
require(len({(r['query_id'],r['position']) for r in sample}) == 90, 'Duplicate result position')
for r in sample:
    host = urlsplit(r['url']).hostname
    host = host[4:] if host.startswith('www.') else host
    coverage[host].add(r['query_id'])
topics = {'V':'variants','P':'price','D':'deadline','S':'space','F':'fuel'}
report('search-coverage', [
    {'host': host, 'queries': len(ids),
     **{label:sum(q.startswith(k) for q in ids) for k,label in topics.items()}}
    for host,ids in sorted(coverage.items(), key=lambda kv:(-len(kv[1]), kv[0]))])

# Hypotheses only. The observations do not contain campaign spend or causal lift.
scenarios = []
for name, clicks, qual, share in [('Reference',200,40,50), ('Lower lift',200,40,25),
                                  ('Fewer clicks',150,40,50), ('Lower qualification',200,30,50)]:
    media = clicks * 20
    cost = media + 10000
    accepted = clicks * D('0.05')
    qualified = accepted * qual / 100
    credited = qualified * D('0.15')
    extra = credited * share / 100
    net = extra * 50000 - cost
    scenarios.append(dict(scenario=name, clicks=clicks, media_inr=media, total_inr=cost,
                          accepted=accepted, qualified=qualified, credited=credited,
                          incremental_pct=share, additional=extra,
                          sales_roas=credited*760000/media, net_inr=net,
                          roi_pct=round(net*100/cost,2)))
require([r['net_inr'] for r in scenarios] == [1000,-6500,-1750,-2750], 'Pilot scenarios changed')
report('pilot-scenarios', scenarios)
# Inline the same aggregates in a local JS file so the report works over file://.
payload = dict(groups=summary, sales=sales, overdue=overdue, scenarios=[
    {k:float(v) if isinstance(v,D) else v for k,v in r.items()} for r in scenarios])
files['assets/figures.js'] = 'window.caseFigures = ' + json.dumps(
    payload, ensure_ascii=False, indent=2) + ';\n'
for relative, content in files.items():
    dest = BASE / relative
    if check:
        require(dest.exists() and dest.read_text(encoding='utf-8') == content,
                'Published output differs: ' + relative)
    else:
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(content.encode('utf-8'))
if args.database:
    target = BASE / 'case.sqlite'
    target.touch(exist_ok=False)
    db.commit()
    saved = sqlite3.connect(target)
    db.backup(saved)
    saved.close()
    print('Saved', target)
print(('Verified' if check else 'Rebuilt'), len(files), 'outputs from synthetic records and search observations.')
print('390 enquiries | 98 bookings | 56 deliveries by day 30 | 60 calendar deliveries | 7 overdue')
