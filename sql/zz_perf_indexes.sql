-- Composite indexes for the common query shapes in backend/server.js buildWhere().
-- Every query filters on L_Status first, so pairing it with the next-most-selective
-- column lets MySQL use one index instead of scanning the whole table.
SET SESSION sql_mode='';
CREATE INDEX idx_status_price ON rets_property (L_Status, L_SystemPrice);
CREATE INDEX idx_status_listingid ON rets_property (L_Status, L_ListingID);
CREATE INDEX idx_status_city ON rets_property (L_Status, L_City);
CREATE INDEX idx_status_geo ON rets_property (L_Status, LMD_MP_Latitude, LMD_MP_Longitude);
CREATE INDEX idx_status_type ON rets_property (L_Status, L_Type_);
CREATE INDEX idx_status_zip ON rets_property (L_Status, L_Zip);

-- Week 9 sorting support. ORDER BY on a column with no index means a filesort
-- over every matching row; with (L_Status, <sort column>, L_ListingID) MySQL
-- walks the index instead and stops after LIMIT rows. L_ListingID is the tie
-- breaker in ORDER BY, so it belongs in the index or the filesort comes back.
CREATE INDEX idx_status_city_price ON rets_property (L_Status, L_City, L_SystemPrice);
CREATE INDEX idx_status_listed ON rets_property (L_Status, ListingContractDate, L_ListingID);
CREATE INDEX idx_status_sqft ON rets_property (L_Status, LM_Int2_3, L_ListingID);
CREATE INDEX idx_status_beds ON rets_property (L_Status, L_Keyword2, L_ListingID);
CREATE INDEX idx_status_price_id ON rets_property (L_Status, L_SystemPrice, L_ListingID);
