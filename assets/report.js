'use strict';
const { groups, sales, overdue, scenarios } = window.caseFigures;
const el = id => document.getElementById(id);
const put = (id, content) => { el(id).innerHTML = content; };
const sum = (rows, field) => rows.reduce((total,row) => total + row[field], 0);
const pct = (n,d) => d ? (100*n/d).toFixed(1)+'%' : '—';
const money = n => (n < 0 ? '−' : '')+'₹'+Math.abs(n).toLocaleString('en-IN',{maximumFractionDigits:2});
const unique = (data,key) => [...new Set(data.map(r=>r[key]))];
const metrics = values => values.map(([label,n])=>'<div><small>'+label+'</small><b>'+n+'</b></div>').join('');
function table(caption, headers, rows) {
  const cell = (tag,v) => '<'+tag+'>'+v+'</'+tag+'>';
  return '<div class="scroll"><table aria-label="'+caption+'"><thead><tr>'+
    headers.map(x=>cell('th',x)).join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr>'+r.map((x,i)=>cell(i?'td':'th',x)).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function render() {
  const outlet=el('outlet').value, source=el('channel').value;
  const region=groups.filter(r=>!outlet||outlet===r.outlet);
  const picked=region.filter(r=>!source||source===r.channel);
  const n=k=>sum(picked,k);
  const leads=n('leads'), booked=n('booked'), delivered=n('delivered');
  put('stats',metrics([['Enquiries',leads],['Bookings',booked],['Deliveries',delivered],['Delivered by day 30',pct(delivered,leads)]]));
  const stages={leads:'Enquiries',reached:'Contacted',qualified:'Qualified',quoted:'Quoted',booked:'Booked',delivered:'Delivered'};
  put('funnel',Object.entries(stages).map(([key,label])=>
    '<div class="bar"><span>'+label+'</span><div><i style="width:'+(leads?100*n(key)/leads:0)+'%"></i></div>'+
    '<b>'+n(key)+' · '+pct(n(key),leads)+'</b></div>').join(''));
  el('drives').textContent='Test drives are optional. '+n('drives')+' were recorded in this group.';
  put('states',table('Booking outcomes',['Outcome','Count','Share'],[
    ['Delivered',delivered,pct(delivered,booked)],['Cancelled',n('cancelled'),pct(n('cancelled'),booked)],
    ['Still pending',n('pending'),pct(n('pending'),booked)]]));
  el('lag').textContent=booked ? 'By 30 November, '+n('received')+' of '+leads+' had taken delivery, including '+(n('received')-delivered)+' after day 30.' : 'No bookings in this selection. Outcome rates are undefined.';
  put('channels',table('Source comparison',['Source','Enquiries','Day 30','30 Nov'],
    unique(region,'channel').sort().map(c=>{
      const g=region.filter(row=>row.channel===c), leads=sum(g,'leads');
      return [c,leads,pct(sum(g,'delivered'),leads),pct(sum(g,'received'),leads)];
    })));
  el('timing').textContent=outlet ? 'Showing '+outlet+' only. Reset to see the group-level comparison.' :
    'At day 30, Event trailed Digital. Six later Event deliveries and two later Digital deliveries reversed that ordering by 30 November.';
}
function preset(i) {
  const s=scenarios[i];
  document.querySelectorAll('#presets button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j?'true':'false'));
  el('scenario').textContent=s.scenario+' · '+s.clicks+' clicks at ₹20';
  put('model',table('Proposed pilot economics',['Measure','Expected'],[
    ['Accepted enquiries',s.accepted],['Qualified by day 7',s.qualified],
    ['Deliveries credited',s.credited.toFixed(3).replace(/0$/,'')],['Sales ROAS',s.sales_roas+'×'],
    ['Incremental share',s.incremental_pct+'%'],['Additional deliveries',s.additional.toFixed(3).replace(/0$/,'')],
    ['Total cost',money(s.total_inr)]]));
  el('net').textContent=(s.net_inr>0?'+':'')+money(s.net_inr)+' · '+s.roi_pct.toFixed(2)+'% ROI';
  el('net').className='big '+(s.net_inr<0?'alert':'good');
  el('reason').textContent=money(s.net_inr+s.total_inr)+' in additional contribution less '+
    money(s.media_inr)+' for media and ₹10,000 in other costs. '+
    ['The thin expected surplus is sensitive to very small changes.',
     'The credited sales stayed the same, but more of those buyers would have purchased anyway.',
     'Fewer clicks reduce the media bill. Fixed costs still apply.',
     'Only three of the ten accepted enquiries qualify.'][i];
}
put('ledger',metrics([['Calendar deliveries',sum(sales,'units')],['Net sales','₹'+(sum(sales,'revenue')/1e7).toFixed(2)+' cr'],
 ['Contribution','₹'+(sum(sales,'contribution')/1e5)+' lakh'],['Per delivery',money(sum(sales,'contribution')/sum(sales,'units'))]]));
const byOutlet=unique(sales,'outlet').map(o=>{
 const rows=sales.filter(x=>x.outlet===o);
 return [o,...['units','planA','planB'].map(k=>sum(rows,k))];
});
put('plans',table('Target comparison',['Outlet','Delivered','Plan A','Plan B'],byOutlet.concat([['Group',sum(sales,'units'),sum(sales,'planA'),sum(sales,'planB')]])));
put('queue',table('Past due on 30 November',['Outlet','Order','Days late','Action'],overdue.map(r=>[r.outlet,r.order_id,r.days_late,r.review])));
scenarios.forEach((s,i)=>{
 const b=document.createElement('button');
 b.textContent=s.scenario;
 b.addEventListener('click',()=>preset(i));
 el('presets').appendChild(b);
});
['outlet','channel'].forEach(k=>el(k).addEventListener('change',render));
function choose(outlet,source) {
 el('outlet').value=outlet;
 el('channel').value=source;
 render();
}
el('example').addEventListener('click',()=>choose('T01','Phone'));
el('clear').addEventListener('click',()=>choose('',''));
render();
preset(0);
