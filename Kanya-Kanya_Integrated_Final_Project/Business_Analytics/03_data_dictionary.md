# Data Dictionary: Hotel Booking Demand

**Source:** Antonio, N., de Almeida, A., and Nunes, L. (2019). Hotel booking demand datasets. *Data in Brief*, 22, 41-49. https://doi.org/10.1016/j.dib.2018.11.126
**Files:** `01_hotel_bookings.csv` (original, 119,390 rows) and `02_hotel_bookings_cleaned.csv` (cleaned, 87,229 rows)
**Grain:** One row = one hotel booking, captured the day before arrival.
**Target variable:** `is_canceled`
**Columns:** 32 (the source paper describes 31 variables; `hotel` was added to tell the two hotels apart)
**Sensitivity:** No personal or hotel identifiers. Agent and company are numeric codes, not names.

## Columns

| # | Column | Type | Unit / range | Nullable (original) | Description | Example values |
|---|---|---|---|---|---|---|
| 1 | hotel | Categorical | 2 levels | No | Hotel type: City Hotel (Lisbon) or Resort Hotel (Algarve) | Resort Hotel, City Hotel |
| 2 | is_canceled | Binary (target) | 0 or 1 | No | 1 if the booking was cancelled, 0 if not | 0, 1 |
| 3 | lead_time | Numeric | Days, 0 to 737 | No | Days between booking entry and arrival date | 342, 737 |
| 4 | arrival_date_year | Integer | 2015 to 2017 | No | Year of arrival | 2015, 2016 |
| 5 | arrival_date_month | Categorical | January to December | No | Month of arrival | July, August |
| 6 | arrival_date_week_number | Integer | 1 to 53 | No | ISO week number of arrival | 27 |
| 7 | arrival_date_day_of_month | Integer | 1 to 31 | No | Day of month of arrival | 1, 15 |
| 8 | stays_in_weekend_nights | Integer | Nights, 0 to 19 | No | Weekend nights (Saturday or Sunday) booked | 0, 2 |
| 9 | stays_in_week_nights | Integer | Nights, 0 to 50 | No | Weeknights (Monday to Friday) booked | 0, 3 |
| 10 | adults | Integer | 0 to 55 | No | Number of adults | 2 |
| 11 | children | Integer | 0 to 10 | Yes (4 blank) | Number of children | 0, 2 |
| 12 | babies | Integer | 0 to 10 | No | Number of babies | 0 |
| 13 | meal | Categorical | BB, HB, FB, SC, Undefined | No | Meal package: BB = bed and breakfast, HB = half board, FB = full board, SC/Undefined = no meal | BB, HB |
| 14 | country | Categorical | ISO 3166-1 alpha-3 codes, 177 values | Yes (488 blank) | Country of origin of the guest. Blank values are labelled "Unknown" in the cleaned file | PRT, GBR |
| 15 | market_segment | Categorical | 8 values | No | How the booking was made, such as Online TA, Offline TA/TO, Direct, Groups, Corporate, Aviation, Complementary, Undefined | Online TA, Direct |
| 16 | distribution_channel | Categorical | 5 values | No | Booking channel: TA (travel agents), TO (tour operators), Direct, Corporate, Undefined | TA/TO, Direct |
| 17 | is_repeated_guest | Binary | 0 or 1 | No | 1 if the guest had a previous booking with the hotel | 0, 1 |
| 18 | previous_cancellations | Integer | 0 to 26 | No | Number of earlier bookings by the same guest that were cancelled | 0, 1 |
| 19 | previous_bookings_not_canceled | Integer | 0 to 72 | No | Number of earlier bookings by the same guest that were not cancelled | 0, 3 |
| 20 | reserved_room_type | Categorical | Codes A to P (10 values) | No | Room type reserved. Coded for anonymity | A, D |
| 21 | assigned_room_type | Categorical | Codes A to P (12 values) | No | Room type given on arrival. May differ from reserved due to overbooking or guest request | A, C |
| 22 | booking_changes | Integer | 0 to 21 | No | Number of amendments made before check-in or cancellation | 0, 3 |
| 23 | deposit_type | Categorical | No Deposit, Non Refund, Refundable | No | Whether a deposit covered the booking. Non Refund = deposit covered the full stay cost; Refundable = deposit below the full cost | No Deposit |
| 24 | agent | Numeric code (categorical) | Codes 1 to 535 | Yes (16,340 blank) | ID of the travel agency that made the booking. Blank values are labelled "No agent" | 9, 240 |
| 25 | company | Numeric code (categorical) | Codes 6 to 543 | Yes (112,593 blank) | ID of the company responsible for the booking. Blank values are labelled "Not applicable" | 110 |
| 26 | days_in_waiting_list | Integer | Days, 0 to 391 | No | Days the booking waited before it was confirmed | 0 |
| 27 | customer_type | Categorical | Transient, Transient-Party, Contract, Group | No | Transient = standalone; Transient-Party = linked to other transient bookings; Contract = has an allotment or contract; Group = part of a group | Transient |
| 28 | adr | Numeric | Monetary units per night, -6.38 to 5,400 | No | Average daily rate: total lodging charges divided by nights stayed. Currency not stated in the source | 0, 75.0, 107.0 |
| 29 | required_car_parking_spaces | Integer | 0 to 8 | No | Number of parking spaces requested | 0, 1 |
| 30 | total_of_special_requests | Integer | 0 to 5 | No | Number of special requests (for example twin beds or a high floor) | 0, 1 |
| 31 | reservation_status | Categorical | Canceled, Check-Out, No-Show | No | Final status of the booking. Directly reveals the outcome, so it is excluded from the model | Check-Out, Canceled |
| 32 | reservation_status_date | Date (text, YYYY-MM-DD) | 2014 to 2017 | No | Date the final status was set. Also reveals the outcome, so it is excluded from the model | 2015-07-01 |

## Derived columns (cleaned file only)

| Column | Formula | Used for |
|---|---|---|
| nights | stays_in_weekend_nights + stays_in_week_nights | Revenue calculation |
| revenue | adr x nights if not cancelled, otherwise 0 | Revenue KPI |
| month_num | Month name converted to 1 to 12 | Calendar sorting |
| lead_group | lead_time in 0 to 30, 31 to 90, 91 to 180, or more than 180 days | Lead-time analysis |
| adr_band | adr in Under 100, 100 to 149, or 150 and above | Price analysis |

## Data quality

- **Completeness:** 31 of 32 columns are complete in the source file. Blanks occur only in children (4), country (488), agent (16,340), and company (112,593).
- **Duplicates:** 31,994 exact duplicate rows, removed in the cleaned file.
- **Impossible values:** 1 negative ADR (removed) and 180 bookings with zero guests (166 removed after de-duplication).
- **Zero ADR:** 1,959 bookings have an ADR of 0. These are kept, as they may be complimentary stays. Confirm this with the hotel data before presenting price findings.
- **Extreme values:** ADR reaches 5,400, which is capped at the 99th percentile for modelling only. The cleaned file keeps the original value.
- **Missing vs not applicable:** The source paper states the PMS has no missing data. "NULL" in agent and company means "not applicable", not missing.

## Lineage

- **Upstream:** The hotels' Property Management System (PMS) SQL databases, extracted by the authors before publication in 2018.
- **Downstream:** Business Analytics dashboard (Google Sheets) and the Data Science model (Python, Google Colab).

## Governance

- **Access:** Public, released with the paper.
- **Sensitivity:** None. No personal data.
- **Retention:** Use as provided by the source; cite the paper in any reuse.
