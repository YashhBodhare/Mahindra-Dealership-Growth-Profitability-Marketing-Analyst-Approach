WITH buyers AS (
 SELECT e.enquiry_id, e.opened_on, e.outlet, e.source AS channel,
        e.contact_on, e.qualified_on, e.test_drive_on, e.quote_on,
        date(e.opened_on,'+30 days') AS deadline, o.order_id, o.booked_on,
        o.promised_on, o.cancelled_on, o.delivered_on
 FROM enquiries e LEFT JOIN orders o USING (enquiry_id)
 WHERE e.model='Bolero' AND e.opened_on BETWEEN '2026-08-01' AND '2026-10-31'
   AND date(e.opened_on,'+30 days') <= '2026-11-30'
)
SELECT *, substr(opened_on,1,7) AS month, 1 AS leads,
       coalesce(contact_on BETWEEN opened_on AND deadline,0) AS reached,
       coalesce(qualified_on BETWEEN opened_on AND deadline,0) AS qualified,
       coalesce(test_drive_on BETWEEN opened_on AND deadline,0) AS drives,
       coalesce(quote_on BETWEEN opened_on AND deadline,0) AS quoted,
       coalesce(booked_on BETWEEN opened_on AND deadline,0) AS booked,
       coalesce(delivered_on BETWEEN opened_on AND deadline,0) AS delivered,
       coalesce(cancelled_on BETWEEN opened_on AND deadline,0) AS cancelled,
       CASE WHEN booked_on BETWEEN opened_on AND deadline
          AND (cancelled_on IS NULL OR cancelled_on>deadline)
          AND (delivered_on IS NULL OR delivered_on>deadline) THEN 1 ELSE 0 END AS pending,
       coalesce(delivered_on BETWEEN opened_on AND '2026-11-30',0) AS received,
       CASE WHEN promised_on < '2026-11-30' AND delivered_on IS NULL AND cancelled_on IS NULL
          THEN cast(julianday('2026-11-30')-julianday(promised_on) AS integer) END AS overdueDays
FROM buyers ORDER BY opened_on, enquiry_id;
