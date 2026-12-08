"""
=============================================================================
  BENGALURU TRAFFIC CONGESTION -- INTERACTIVE EDA MENU
=============================================================================
  Run:   python eda.py
  Then choose a dataset, choose a specific analysis, and the graph appears.
=============================================================================
"""
# Fix Windows console encoding so Unicode arrows/ticks print correctly
import sys
import io
import os

# Console encoding is not a startup requirement on every runner.
if hasattr(sys.stdout, "buffer"):
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

import pandas as pd
from pathlib import Path

# -- Analysis module imports -------------------------------------------------
from analysis import main_traffic, station_crashes, crash_trend, violations

# -- Paths ------------------------------------------------------------------
ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

DATA = {
    1: Path("data/raw/Banglore_traffic_Dataset.csv"),
    2: Path("data/raw/btp_2025_station_wise.csv"),
    3: Path("data/raw/a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv"),
    4: Path("data/raw/169b0ea2-4092-4d78-b450-ae39ad2d8197.csv"),
}

# -- Session cache (each dataset loaded only once per run) ------------------
_cache: dict = {}


# ===========================================================================
#  HELPERS
# ===========================================================================

SEP  = "=" * 65
DASH = "-" * 65

def _header(title: str) -> None:
    print()
    print(SEP)
    print(f"  {title}")
    print(SEP)


def _ask(prompt: str, valid: list) -> str:
    """Keep prompting until the user picks a valid option."""
    while True:
        raw = input(f"\n{prompt}  > ").strip().upper()
        if raw in [v.upper() for v in valid]:
            return raw
        print(f"  [!] Invalid choice. Options: {', '.join(valid)}")


def _check_file(path: Path) -> bool:
    if not path.exists():
        print(f"\n  [!] File not found: {path}")
        print("      Copy the CSV into data/raw/ and try again.\n")
        return False
    return True


# ===========================================================================
#  DATASET LOADERS  (results cached after first load)
# ===========================================================================

def _get_main_df():
    if "main_df" not in _cache:
        if not _check_file(DATA[1]):
            return None, None
        print("\n  Loading primary dataset ...", end=" ", flush=True)
        df = main_traffic.load_and_inspect()
        _cache["main_df"] = df
        print("done.")
    return _cache["main_df"], None


def _get_btp():
    if "btp" not in _cache:
        if not _check_file(DATA[2]):
            return None, None
        print("\n  Loading station-wise crash data ...", end=" ", flush=True)
        btp, cols = station_crashes.load_and_inspect()
        _cache["btp"] = (btp, cols)
        print("done.")
    return _cache["btp"]


def _get_crash():
    if "crash" not in _cache:
        if not _check_file(DATA[3]):
            return None, None
        print("\n  Loading annual crash trend data ...", end=" ", flush=True)
        cr, cols = crash_trend.load_and_inspect()
        _cache["crash"] = (cr, cols)
        print("done.")
    return _cache["crash"]


def _get_violations():
    if "violations" not in _cache:
        if not _check_file(DATA[4]):
            return None, None
        print("\n  Loading traffic violations data ...", end=" ", flush=True)
        vio, cols = violations.load_and_inspect()
        _cache["violations"] = (vio, cols)
        print("done.")
    return _cache["violations"]


# ===========================================================================
#  INLINE GRAPH HELPERS  (single-graph shortcuts for the menu)
# ===========================================================================

def _savefig(fig, name: str, dpi: int = 300) -> None:
    import matplotlib.pyplot as plt
    path = Path("outputs/graphs") / f"{name}.png"
    fig.savefig(path, dpi=dpi, bbox_inches="tight")
    print(f"   Saved -> {path}")
    plt.show()
    plt.close(fig)


def _hist_volume(df):
    """Graph 1 only."""
    import matplotlib.pyplot as plt
    import matplotlib.ticker as mticker
    if "Traffic Volume" not in df.columns:
        print("  [SKIP] 'Traffic Volume' column not found.")
        return
    fig, ax = plt.subplots(figsize=(9, 5))
    ax.hist(df["Traffic Volume"].dropna(), bins=30, edgecolor="black", color="#2563EB")
    ax.set_title("Distribution of Traffic Volume", fontsize=14, fontweight="bold")
    ax.set_xlabel("Traffic Volume")
    ax.set_ylabel("Number of Observations")
    ax.xaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    fig.suptitle("Graph 1", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _savefig(fig, "01_hist_traffic_volume")


def _hist_congestion(df):
    """Graph 2 only."""
    import matplotlib.pyplot as plt
    if "Congestion Level" not in df.columns:
        print("  [SKIP] 'Congestion Level' column not found.")
        return
    fig, ax = plt.subplots(figsize=(9, 5))
    ax.hist(df["Congestion Level"].dropna(), bins=30, edgecolor="black", color="#DC2626")
    ax.set_title("Distribution of Congestion Level", fontsize=14, fontweight="bold")
    ax.set_xlabel("Congestion Level (%)")
    ax.set_ylabel("Number of Observations")
    fig.suptitle("Graph 2", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _savefig(fig, "02_hist_congestion_level")


def _scatter_only(df):
    """Graph 7 only."""
    import matplotlib.pyplot as plt
    import matplotlib.ticker as mticker
    import seaborn as sns
    import numpy as np
    if "Traffic Volume" not in df.columns or "Congestion Level" not in df.columns:
        print("  [SKIP] Required columns not found.")
        return
    fig, ax = plt.subplots(figsize=(9, 5))
    sns.scatterplot(data=df, x="Traffic Volume", y="Congestion Level",
                    alpha=0.35, color="#2563EB", ax=ax)
    x = df["Traffic Volume"].dropna()
    y = df["Congestion Level"].dropna()
    idx = x.index.intersection(y.index)
    x, y = x[idx], y[idx]
    m, b = np.polyfit(x, y, 1)
    x_line = np.linspace(x.min(), x.max(), 200)
    r = np.corrcoef(x, y)[0, 1]
    ax.plot(x_line, m * x_line + b, color="#DC2626", linewidth=2,
            label=f"Trend (r = {r:.3f})")
    ax.set_title("Traffic Volume vs Congestion Level", fontsize=14, fontweight="bold")
    ax.set_xlabel("Traffic Volume")
    ax.set_ylabel("Congestion Level (%)")
    ax.xaxis.set_major_formatter(mticker.FuncFormatter(lambda v, _: f"{int(v):,}"))
    ax.legend()
    fig.suptitle("Graph 7", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _savefig(fig, "07_scatter_volume_vs_congestion")


def _heatmap_only(df):
    """Graph 8 only."""
    import matplotlib.pyplot as plt
    import seaborn as sns
    corr = df.select_dtypes(include="number").corr().round(2)
    fig, ax = plt.subplots(figsize=(12, 8))
    sns.heatmap(corr, annot=True, cmap="coolwarm", fmt=".2f",
                linewidths=0.5, square=True, ax=ax, annot_kws={"size": 9})
    ax.set_title("Correlation Heatmap -- Numeric Features",
                 fontsize=14, fontweight="bold")
    plt.tight_layout()
    fig.suptitle("Graph 8", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _savefig(fig, "08_heatmap_correlation")


# ===========================================================================
#  DATASET 1 SUB-MENU  --  Primary Traffic (Graphs 1-11)
# ===========================================================================

MENU_MAIN_TRAFFIC = [
    ("A", "Data Inspection & Preprocessing (shape, dtypes, missing, duplicates)"),
    ("B", "Outlier Detection -- IQR + Boxplot                   [Graph  3]"),
    ("C", "Univariate -- Traffic Volume Histogram               [Graph  1]"),
    ("D", "Univariate -- Congestion Level Histogram             [Graph  2]"),
    ("E", "Area-wise Average Congestion -- Bar Chart            [Graph  4]"),
    ("F", "Top 8 Roads by Traffic Volume -- Bar Chart           [Graph  5]"),
    ("G", "Monthly Congestion Trend -- Line Chart               [Graph  6]"),
    ("H", "Traffic Volume vs Congestion -- Scatter Plot         [Graph  7]"),
    ("I", "Correlation Heatmap                                  [Graph  8]"),
    ("J", "Weather-wise Congestion -- Bar Chart                 [Graph  9]"),
    ("K", "Roadwork vs Congestion -- Bar Chart                  [Graph 10]"),
    ("L", "Area-wise Multivariate Heatmap (Standardised)        [Graph 11]"),
    ("0", "Run ALL analyses for this dataset (Graphs 1-11)"),
]


def _menu_main_traffic():
    while True:
        _header("Dataset 1 -- Primary Traffic  |  Banglore_traffic_Dataset.csv")
        for key, desc in MENU_MAIN_TRAFFIC:
            print(f"  [{key}]  {desc}")
        print(DASH)
        print("  [B]  <- Back to main menu")
        print(DASH)

        choices = [k for k, _ in MENU_MAIN_TRAFFIC] + ["B"]
        sel = _ask("Select analysis", choices)

        if sel == "B":
            return

        # Load (or retrieve from cache)
        df = _cache.get("main_df")
        if df is None:
            df, _ = _get_main_df()
            if df is None:
                input("\n  Press Enter to continue ...")
                continue

        if sel == "A":
            print(f"\n  Shape      : {df.shape[0]:,} rows x {df.shape[1]} columns")
            print(f"\n  Columns    : {df.columns.tolist()}")
            print(f"\n  First 5 rows:\n{df.head()}")
            print(f"\n  Statistical summary:\n{df.describe().round(2)}")
            miss = df.isnull().sum()
            print(f"\n  Missing values:\n{miss[miss > 0] if miss.any() else '  None'}")
            print(f"\n  Duplicate rows : {df.duplicated().sum():,}")

        elif sel == "0":
            main_traffic.outlier_analysis(df)
            main_traffic.univariate_analysis(df)
            main_traffic.area_congestion(df)
            main_traffic.road_traffic_volume(df)
            main_traffic.monthly_congestion_trend(df)
            main_traffic.correlation_analysis(df)
            main_traffic.weather_congestion(df)
            main_traffic.roadwork_analysis(df)
            main_traffic.area_multivariate_heatmap(df)
            print("\n  [OK] All 11 analyses for Dataset 1 complete.")

        else:
            dispatch = {
                "B": lambda: main_traffic.outlier_analysis(df),
                "C": lambda: _hist_volume(df),
                "D": lambda: _hist_congestion(df),
                "E": lambda: main_traffic.area_congestion(df),
                "F": lambda: main_traffic.road_traffic_volume(df),
                "G": lambda: main_traffic.monthly_congestion_trend(df),
                "H": lambda: _scatter_only(df),
                "I": lambda: _heatmap_only(df),
                "J": lambda: main_traffic.weather_congestion(df),
                "K": lambda: main_traffic.roadwork_analysis(df),
                "L": lambda: main_traffic.area_multivariate_heatmap(df),
            }
            dispatch[sel]()

        input("\n  Press Enter to return to this sub-menu ...")


# ===========================================================================
#  DATASET 2 SUB-MENU  --  Station-wise Crashes (Graphs 12-13)
# ===========================================================================

MENU_STATION = [
    ("A", "Data Inspection (shape, columns, head)"),
    ("B", "Zone-wise Fatal vs Non-Fatal -- Stacked Bar      [Graph 12]"),
    ("C", "Top 10 Police Stations by Crashes -- Bar Chart   [Graph 13]"),
    ("0", "Run ALL analyses for this dataset (Graphs 12-13)"),
]


def _menu_station():
    while True:
        _header("Dataset 2 -- Station-wise Crashes  |  btp_2025_station_wise.csv")
        for key, desc in MENU_STATION:
            print(f"  [{key}]  {desc}")
        print(DASH)
        print("  [B]  <- Back to main menu")
        print(DASH)

        choices = [k for k, _ in MENU_STATION] + ["B"]
        sel = _ask("Select analysis", choices)

        if sel == "B":
            return

        result = _get_btp()
        if result[0] is None:
            input("\n  Press Enter to continue ...")
            continue
        btp, cols = result

        if sel == "A":
            print(f"\n  Shape  : {btp.shape[0]:,} rows x {btp.shape[1]} columns")
            print(f"\n  Columns: {btp.columns.tolist()}")
            print(f"\n  First 5 rows:\n{btp.head()}")
        elif sel == "0":
            station_crashes.zone_crash_analysis(btp, cols)
            station_crashes.top_stations(btp, cols)
            print("\n  [OK] All analyses for Dataset 2 complete.")
        elif sel == "B":
            station_crashes.zone_crash_analysis(btp, cols)
        elif sel == "C":
            station_crashes.top_stations(btp, cols)

        input("\n  Press Enter to return to this sub-menu ...")


# ===========================================================================
#  DATASET 3 SUB-MENU  --  Annual Crash Trend (Graphs 14-16)
# ===========================================================================

MENU_CRASH = [
    ("A", "Data Inspection (shape, columns, head)"),
    ("B", "Annual Crash & Fatality Trend -- Line Chart      [Graph 14]"),
    ("C", "Year-on-Year Crash Change -- Bar Chart           [Graph 15]"),
    ("D", "Crash Prediction 2026-2027 -- Regression         [Graph 16]"),
    ("0", "Run ALL analyses for this dataset (Graphs 14-16)"),
]


def _menu_crash():
    while True:
        _header("Dataset 3 -- Annual Crash Trend  |  bengaluru_crashes_trend_2007_2025.csv")
        for key, desc in MENU_CRASH:
            print(f"  [{key}]  {desc}")
        print(DASH)
        print("  [B]  <- Back to main menu")
        print(DASH)

        choices = [k for k, _ in MENU_CRASH] + ["B"]
        sel = _ask("Select analysis", choices)

        if sel == "B":
            return

        result = _get_crash()
        if result[0] is None:
            input("\n  Press Enter to continue ...")
            continue
        cr, cols = result

        if sel == "A":
            print(f"\n  Shape  : {cr.shape[0]:,} rows x {cr.shape[1]} columns")
            print(f"\n  Columns: {cr.columns.tolist()}")
            print(f"\n  First 5 rows:\n{cr.head()}")
        elif sel == "0":
            crash_trend.annual_crash_trend(cr, cols)
            crash_trend.yoy_change(cr, cols)
            crash_trend.regression_prediction(cr, cols)
            print("\n  [OK] All analyses for Dataset 3 complete.")
        else:
            dispatch = {
                "B": lambda: crash_trend.annual_crash_trend(cr, cols),
                "C": lambda: crash_trend.yoy_change(cr, cols),
                "D": lambda: crash_trend.regression_prediction(cr, cols),
            }
            dispatch[sel]()

        input("\n  Press Enter to return to this sub-menu ...")


# ===========================================================================
#  DATASET 4 SUB-MENU  --  Traffic Violations (Graphs 17-19)
# ===========================================================================

MENU_VIOLATIONS = [
    ("A", "Data Inspection (shape, columns, head, missing values)"),
    ("B", "Yearly Traffic Violations Trend -- Line Chart    [Graph 17]"),
    ("C", "Yearly Fine Collection -- Bar Chart              [Graph 18]"),
    ("D", "Violation Cases vs Fine Collection -- Scatter    [Graph 19]"),
    ("0", "Run ALL analyses for this dataset (Graphs 17-19)"),
]


def _menu_violations():
    while True:
        _header("Dataset 4 -- Traffic Violations  |  bengaluru_traffic_violations.csv")
        for key, desc in MENU_VIOLATIONS:
            print(f"  [{key}]  {desc}")
        print(DASH)
        print("  [B]  <- Back to main menu")
        print(DASH)

        choices = [k for k, _ in MENU_VIOLATIONS] + ["B"]
        sel = _ask("Select analysis", choices)

        if sel == "B":
            return

        result = _get_violations()
        if result[0] is None:
            input("\n  Press Enter to continue ...")
            continue
        vio, cols = result

        if sel == "A":
            print(f"\n  Shape  : {vio.shape[0]:,} rows x {vio.shape[1]} columns")
            print(f"\n  Columns: {vio.columns.tolist()}")
            print(f"\n  First 5 rows:\n{vio.head()}")
            print(f"\n  Missing values:\n{vio.isnull().sum().to_string()}")
        elif sel == "0":
            violations.yearly_violations(vio, cols)
            violations.fine_collection(vio, cols)
            violations.cases_vs_fines(vio, cols)
            print("\n  [OK] All analyses for Dataset 4 complete.")
        else:
            dispatch = {
                "B": lambda: violations.yearly_violations(vio, cols),
                "C": lambda: violations.fine_collection(vio, cols),
                "D": lambda: violations.cases_vs_fines(vio, cols),
            }
            dispatch[sel]()

        input("\n  Press Enter to return to this sub-menu ...")


# ===========================================================================
#  MAIN MENU
# ===========================================================================

MAIN_MENU = [
    ("1", "Primary Traffic Dataset (2022-2024)         -- 11 analyses  [Graphs  1-11]"),
    ("2", "Station-wise Crashes -- BTP 2025            --  2 analyses  [Graphs 12-13]"),
    ("3", "Annual Crash Trend (2007-2025) + Regression --  3 analyses  [Graphs 14-16]"),
    ("4", "Traffic Violations                          --  3 analyses  [Graphs 17-19]"),
    ("0", "Run ALL datasets -- full analysis           [Graphs  1-19]"),
]


def main():
    while True:
        _header("BENGALURU TRAFFIC CONGESTION -- EDA  |  Select a Dataset")
        for key, desc in MAIN_MENU:
            print(f"  [{key}]  {desc}")
        print(DASH)
        print("  [Q]  Quit")
        print(DASH)

        choices = [k for k, _ in MAIN_MENU] + ["Q"]
        sel = _ask("Choose a dataset", choices)

        if sel == "Q":
            print("\n  Goodbye!\n")
            sys.exit(0)

        elif sel == "1":
            if "main_df" not in _cache:
                df, _ = _get_main_df()
                if df is None:
                    input("\n  Press Enter to continue ...")
                    continue
            _menu_main_traffic()

        elif sel == "2":
            _menu_station()

        elif sel == "3":
            _menu_crash()

        elif sel == "4":
            _menu_violations()

        elif sel == "0":
            print("\n  Running full analysis -- all 4 datasets ...\n")
            main_traffic.run()
            station_crashes.run()
            crash_trend.run()
            violations.run()
            print()
            print(SEP)
            print("  [OK] Complete EDA finished -- all 19 graphs saved.")
            print("       Graphs -> outputs/graphs/")
            print("       Tables -> outputs/tables/")
            print(SEP)
            input("\n  Press Enter to return to main menu ...")


# ===========================================================================
if __name__ == "__main__":
    print()
    print(SEP)
    print("  BENGALURU TRAFFIC CONGESTION -- EDA")
    print("  Graphs -> outputs/graphs/   |   Tables -> outputs/tables/")
    print(SEP)
    main()
