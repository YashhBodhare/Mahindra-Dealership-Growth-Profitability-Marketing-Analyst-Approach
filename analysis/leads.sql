-- Use the same column names as the Data Analyst case for the 11 query examples.
CREATE VIEW v_leads AS
SELECT c.*, e.model, e.preference, e.status_at_cutoff, e.lost_on, e.loss_reason,
       c.channel AS lead_source, c.deadline AS enquiry_deadline,
       c.reached AS contacted_30, c.qualified AS qualified_30, c.drives AS tested_30,
       c.quoted AS quoted_30, c.booked AS booked_30, c.delivered AS delivered_30,
       c.cancelled AS cancelled_30, a.available AS stock_at_open
FROM cohort c
JOIN enquiries e USING (enquiry_id)
LEFT JOIN availability a ON a.day = c.opened_on AND a.outlet = c.outlet AND a.model = e.model;
