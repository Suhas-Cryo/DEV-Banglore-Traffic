# Bengaluru Traffic Congestion — Complete EDA Project

## Project Structure
```
bengaluru_traffic_eda/
│
├── data/
│   └── raw/
│       ├── Banglore_traffic_Dataset.csv          ← Primary (2022–2024)
│       ├── btp_2025_station_wise.csv             ← Station-wise crashes (2025)
│       ├── a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv ← Annual crash trend
│       └── 169b0ea2-4092-4d78-b450-ae39ad2d8197.csv ← Traffic violations
│
├── outputs/
│   ├── graphs/      ← All 19 PNG graphs saved here
│   ├── tables/      ← CSV summaries saved here
│   └── reports/
│
├── analysis/
│   ├── __init__.py
│   ├── main_traffic.py    ← Graphs 1–11  (Primary dataset)
│   ├── station_crashes.py ← Graphs 12–13 (BTP station-wise)
│   ├── crash_trend.py     ← Graphs 14–16 (Annual trend + regression)
│   └── violations.py      ← Graphs 17–19 (Traffic violations)
│
├── eda.py           ← MAIN ENTRY POINT — run this
├── requirements.txt
└── README.md
```

## Setup

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Add your datasets
Copy all four CSV files into `data/raw/`:
- `Banglore_traffic_Dataset.csv`
- `btp_2025_station_wise.csv`
- `a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv`
- `169b0ea2-4092-4d78-b450-ae39ad2d8197.csv`

### 3. Run the analysis
```bash
python eda.py
```

---

## Graph Index

| No. | Graph | Dataset | Module |
|-----|-------|---------|--------|
| 1 | Traffic Volume Distribution (Histogram) | Main traffic | main_traffic.py |
| 2 | Congestion Level Distribution (Histogram) | Main traffic | main_traffic.py |
| 3 | Traffic Volume Outlier Detection (Boxplot) | Main traffic | main_traffic.py |
| 4 | Average Congestion by Area (Bar) | Main traffic | main_traffic.py |
| 5 | Top 8 Roads by Traffic Volume (Bar) | Main traffic | main_traffic.py |
| 6 | Monthly Average Congestion Trend (Line) | Main traffic | main_traffic.py |
| 7 | Traffic Volume vs Congestion (Scatter) | Main traffic | main_traffic.py |
| 8 | Correlation Heatmap | Main traffic | main_traffic.py |
| 9 | Average Congestion by Weather (Bar) | Main traffic | main_traffic.py |
| 10 | Congestion During Roadwork (Bar) | Main traffic | main_traffic.py |
| 11 | Area-wise Standardised Heatmap | Main traffic | main_traffic.py |
| 12 | Zone-wise Fatal vs Non-Fatal Crashes (Stacked Bar) | BTP station-wise | station_crashes.py |
| 13 | Top 10 Police Stations by Crashes (Bar) | BTP station-wise | station_crashes.py |
| 14 | Annual Crash & Fatality Trend (Line) | Crash trend | crash_trend.py |
| 15 | Year-on-Year Crash Change (Bar) | Crash trend | crash_trend.py |
| 16 | Crash Prediction 2026–2027 (Regression) | Crash trend | crash_trend.py |
| 17 | Yearly Traffic Violations Trend (Line) | Violations | violations.py |
| 18 | Yearly Fine Collection (Bar) | Violations | violations.py |
| 19 | Violation Cases vs Fine Collection (Scatter) | Violations | violations.py |

---

## Important Notes

1. **Datasets are NOT combined** — each CSV is analysed independently as stated in the project report.
2. **Column auto-detection** — the supplementary modules automatically detect column names from each CSV. Check the printed output to confirm the mapping is correct.
3. **KTC Act blank fields** are preserved as `NaN` and are NOT filled with 0.
4. **Outliers are flagged, not removed** — extreme values are reported for inspection, not automatically excluded.
5. **Regression is a baseline model only** — trained on 5 observations (2021–2025); predictions for 2026–2027 are indicative only.
