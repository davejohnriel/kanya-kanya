# Descriptive Analytics Report: Hotel Bookings (2015 to 2017)

**Dataset:** Hotel Booking Demand, City Hotel and Resort Hotel
**Cleaned records analysed:** 87,229 bookings (from 119,390 original rows)
**Period:** Arrivals from July 2015 to August 2017

## 1. Summary

Across the cleaned dataset, 24,009 of 87,229 bookings were cancelled, a cancellation rate of 27.5%. Non-cancelled bookings generated about 22.97 million in revenue, calculated as ADR multiplied by nights stayed. The average daily rate (ADR) is 106.52, with a median of 98.20. City Hotel accounts for 61% of bookings and has a higher cancellation rate (30.1%) than Resort Hotel (23.5%).

## 2. Data cleaning summary

The original file had 31,994 exact duplicate rows, which were removed. Blank company values were labelled "Not applicable," blank agent values "No agent," and blank country values "Unknown." Missing children counts were set to 0. Bookings with a negative ADR (1 row) or zero guests (166 rows) were removed. The cleaned file keeps all 32 original columns.

## 3. Key performance indicators

| KPI | Value |
|---|---|
| Total bookings | 87,229 |
| Cancelled bookings | 24,009 |
| Cancellation rate | 27.5% |
| Average daily rate (ADR) | 106.52 |
| Revenue (non-cancelled) | 22,967,612 |
| Average lead time (days) | 79.97 |

## 4. Descriptive statistics

ADR has a mean of 106.52, a median of 98.20, and a standard deviation of 54.89. The middle 50% of bookings fall between 72.25 and 134.10. The maximum is 5,400, far above the typical range, so ADR is strongly right-skewed. Lead time has a mean of 79.97 days and a median of 49 days, with a standard deviation of 86.06. Stays average 3.63 nights (median 3).

## 5. What happened: cancellation patterns

**By hotel.** City Hotel had 53,274 bookings and a 30.1% cancellation rate. Resort Hotel had 33,955 bookings and a 23.5% rate.

**By month.** Cancellation rates are highest in the summer. August had the highest rate at 32.2%, followed by July at 31.8%. January (22.1%) and November (21.2%) were the lowest. August also produced the most revenue, about 4.61 million.

**By year.** The cancellation rate rose each year: 20.3% in 2015, 26.5% in 2016, and 31.9% in 2017. The 2017 figure covers only January to August.

**By market segment.** Online travel agents accounted for 51,553 bookings (59% of the total) and had the highest cancellation rate at 35.4%. Corporate bookings had the lowest at 12.1%.

**By deposit type.** Most bookings (86,084) have no deposit, with a 26.7% cancellation rate. Only 1,038 bookings are "Non Refund," and 94.7% of those were cancelled. This is unusual and should be checked before it is presented as a finding.

**By customer type.** Transient customers, who make up 82% of bookings, cancel at 30.1%. Group customers cancel at 9.8%.

## 6. Diagnostic observations

**Lead time.** Cancellation rises as lead time grows: 16.4% for 0 to 30 days, 32.0% for 31 to 90 days, 35.0% for 91 to 180 days, and 39.7% for more than 180 days.

**Price.** Higher-priced bookings cancel more often: 22.5% for ADR under 100, 31.9% for 100 to 149, and 35.1% for 150 and above.

**Guest history.** Repeat guests cancel at 7.7%, compared with 28.3% for first-time guests.

**Special requests.** Bookings with no special requests cancel at 33.3%. The rate drops to 22.4% with one request and continues to fall with more requests.

**Parking.** Bookings that request parking have a lower cancellation rate, which is consistent with the negative correlation between parking and cancellation (-0.18).

## 7. Notes and limitations

The revenue figure is calculated only from non-cancelled bookings, so it is naturally linked to the cancellation rate. Treat revenue as a business measure rather than a predictor of cancellation. The 2017 cancellation rate covers only eight months, so year comparisons are not fully like-for-like. The ADR outlier (5,400) has not been capped in this report; the Colab notebook caps it for modelling only. The Non Refund finding should be checked against the data dictionary before presentation.
