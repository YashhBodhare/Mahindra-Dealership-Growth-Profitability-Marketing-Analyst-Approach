WITH sales AS (
  SELECT e.outlet, substr(o.delivered_on,1,7) AS month, count(*) AS units,
         count(f.net_realisation_inr) AS records,
         CASE WHEN count(*)=count(f.net_realisation_inr) THEN sum(f.net_realisation_inr) END AS revenue,
         CASE WHEN count(*)=count(f.net_realisation_inr-f.acquisition_inr+f.incentive_inr+
                 f.ancillary_inr-f.variable_cost_inr) THEN sum(f.net_realisation_inr-f.acquisition_inr+
                 f.incentive_inr+f.ancillary_inr-f.variable_cost_inr) END AS contribution
  FROM orders o JOIN enquiries e USING(enquiry_id) LEFT JOIN finance f USING(order_id)
  WHERE e.model='Bolero' AND o.delivered_on BETWEEN '2026-08-01' AND '2026-10-31'
  GROUP BY 1,2
)
SELECT t.month,t.outlet,t.plan_a AS planA,t.plan_b AS planB,
       coalesce(s.units,0) AS units,coalesce(s.records,0) AS records,
       CASE WHEN s.units IS NULL THEN 0 ELSE s.revenue END AS revenue,
       CASE WHEN s.units IS NULL THEN 0 ELSE s.contribution END AS contribution
FROM targets t LEFT JOIN sales s USING(month,outlet)
WHERE t.model='Bolero' AND t.month BETWEEN '2026-08' AND '2026-10'
ORDER BY t.outlet,t.month;
