"""
=============================================================================
  MODULE 1 — PRIMARY TRAFFIC DATASET ANALYSIS
  File : Banglore_traffic_Dataset.csv
  Graphs: 1–11  (Histogram × 2, Boxplot, Bar × 4, Line, Scatter, Heatmap × 2)
=============================================================================
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import seaborn as sns
from pathlib import Path

# ── Paths ─────────────────────────────────────────────────────────────────
RAW   = Path("data/raw/Banglore_traffic_Dataset.csv")
GDIR  = Path("outputs/graphs")
TDIR  = Path("outputs/tables")

# ── Shared style ──────────────────────────────────────────────────────────
PALETTE = "coolwarm"
SAVE_DPI = 300


def _save(fig: plt.Figure, name: str) -> None:
    """Save figure to outputs/graphs/ and show it."""
    path = GDIR / f"{name}.png"
    fig.savefig(path, dpi=SAVE_DPI, bbox_inches="tight")
    print(f"   Saved → {path}")
    plt.close(fig)


# ═══════════════════════════════════════════════════════════════════════════
# A. DATA INSPECTION AND PREPROCESSING
# ═══════════════════════════════════════════════════════════════════════════

def load_and_inspect() -> pd.DataFrame:
    print("\n── A. Data Inspection & Preprocessing ──────────────────────────")

    if not RAW.exists():
        raise FileNotFoundError(
            f"\n[ERROR] Dataset not found: {RAW}\n"
            "Place 'Banglore_traffic_Dataset.csv' inside data/raw/ and re-run."
        )

    df_raw = pd.read_csv(RAW)
    df = df_raw.copy()

    # ── Basic information ──────────────────────────────────────────────
    print(f"\nShape      : {df.shape[0]:,} rows × {df.shape[1]} columns")
    print(f"\nFirst 5 rows:\n{df.head()}")
    print(f"\nColumn info:")
    df.info()
    print(f"\nStatistical summary:\n{df.describe().round(2)}")

    # ── Missing values ─────────────────────────────────────────────────
    missing = df.isnull().sum()
    pct     = (missing / len(df) * 100).round(2)
    miss_df = pd.DataFrame({"Missing": missing, "Pct (%)": pct})
    miss_df = miss_df[miss_df["Missing"] > 0]

    if miss_df.empty:
        print("\nMissing values : None detected ✓")
    else:
        print(f"\nMissing values:\n{miss_df}")

    miss_df.to_csv(TDIR / "missing_values.csv")

    # ── Duplicates ─────────────────────────────────────────────────────
    dups = df.duplicated().sum()
    print(f"\nDuplicate rows : {dups:,}")

    # ── Clean column names ─────────────────────────────────────────────
    df.columns = df.columns.str.strip()

    # ── Date conversion ────────────────────────────────────────────────
    if "Date" in df.columns:
        df["Date"] = pd.to_datetime(df["Date"], errors="coerce")
        invalid_dates = df["Date"].isna().sum()
        print(f"\nDate range     : {df['Date'].min().date()}  →  {df['Date'].max().date()}")
        print(f"Invalid dates  : {invalid_dates}")

    return df


# ═══════════════════════════════════════════════════════════════════════════
# B. OUTLIER DETECTION (IQR)
# ═══════════════════════════════════════════════════════════════════════════

def outlier_analysis(df: pd.DataFrame) -> None:
    print("\n── B. Outlier Detection (IQR) ───────────────────────────────────")

    num = df.select_dtypes(include="number")
    summary_rows = []

    for col in num.columns:
        q1 = num[col].quantile(0.25)
        q3 = num[col].quantile(0.75)
        iqr = q3 - q1
        lower = q1 - 1.5 * iqr
        upper = q3 + 1.5 * iqr
        n_out = df[(df[col] < lower) | (df[col] > upper)].shape[0]
        pct   = round(n_out / len(df) * 100, 2)
        print(f"   {col:<40}  Outliers: {n_out:>5}  ({pct}%)")
        summary_rows.append(
            {"Column": col, "Q1": round(q1, 2), "Q3": round(q3, 2),
             "IQR": round(iqr, 2), "Lower Fence": round(lower, 2),
             "Upper Fence": round(upper, 2), "Outliers": n_out, "Pct (%)": pct}
        )

    pd.DataFrame(summary_rows).to_csv(TDIR / "iqr_outliers.csv", index=False)

    # ── Graph 3 : Boxplot – Traffic Volume ────────────────────────────
    if "Traffic Volume" in df.columns:
        fig, ax = plt.subplots(figsize=(10, 5))
        sns.boxplot(y=df["Traffic Volume"], color="#4A90D9", ax=ax)
        ax.set_title("Traffic Volume — Outlier Detection (Box Plot)", fontsize=14, fontweight="bold")
        ax.set_ylabel("Traffic Volume")
        ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
        fig.suptitle("Graph 3", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
        _save(fig, "03_boxplot_traffic_volume")


# ═══════════════════════════════════════════════════════════════════════════
# C. UNIVARIATE ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def univariate_analysis(df: pd.DataFrame) -> None:
    print("\n── C. Univariate Analysis ───────────────────────────────────────")

    # ── Graph 1 : Histogram – Traffic Volume ─────────────────────────
    if "Traffic Volume" in df.columns:
        fig, ax = plt.subplots(figsize=(9, 5))
        ax.hist(df["Traffic Volume"].dropna(), bins=30, edgecolor="black", color="#2563EB")
        ax.set_title("Distribution of Traffic Volume", fontsize=14, fontweight="bold")
        ax.set_xlabel("Traffic Volume")
        ax.set_ylabel("Number of Observations")
        ax.xaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
        fig.suptitle("Graph 1", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
        _save(fig, "01_hist_traffic_volume")

    # ── Graph 2 : Histogram – Congestion Level ───────────────────────
    if "Congestion Level" in df.columns:
        fig, ax = plt.subplots(figsize=(9, 5))
        ax.hist(df["Congestion Level"].dropna(), bins=30, edgecolor="black", color="#DC2626")
        ax.set_title("Distribution of Congestion Level", fontsize=14, fontweight="bold")
        ax.set_xlabel("Congestion Level (%)")
        ax.set_ylabel("Number of Observations")
        fig.suptitle("Graph 2", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
        _save(fig, "02_hist_congestion_level")


# ═══════════════════════════════════════════════════════════════════════════
# D. AREA-WISE CONGESTION ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def area_congestion(df: pd.DataFrame) -> None:
    print("\n── D. Area-wise Congestion Analysis ────────────────────────────")

    if "Area Name" not in df.columns or "Congestion Level" not in df.columns:
        print("   [SKIP] Required columns not found.")
        return

    area = (
        df.groupby("Area Name")["Congestion Level"]
        .mean()
        .sort_values(ascending=False)
        .round(2)
    )

    print(f"\nArea-wise average congestion (%):\n{area.to_string()}")
    area.to_csv(TDIR / "area_congestion.csv", header=["Avg Congestion (%)"])

    # ── Graph 4 : Bar – Average Congestion by Area ───────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    colors = plt.cm.RdYlGn_r(np.linspace(0.2, 0.9, len(area)))
    area.plot(kind="bar", ax=ax, color=colors, edgecolor="black", linewidth=0.6)
    ax.set_title("Average Congestion by Area", fontsize=14, fontweight="bold")
    ax.set_xlabel("Area")
    ax.set_ylabel("Average Congestion (%)")
    ax.set_ylim(0, 110)
    for bar in ax.patches:
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 0.8,
            f"{bar.get_height():.1f}%",
            ha="center", va="bottom", fontsize=8
        )
    plt.xticks(rotation=45, ha="right")
    plt.tight_layout()
    fig.suptitle("Graph 4", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "04_bar_area_congestion")


# ═══════════════════════════════════════════════════════════════════════════
# E. ROAD-WISE TRAFFIC VOLUME ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def road_traffic_volume(df: pd.DataFrame) -> None:
    print("\n── E. Road-wise Traffic Volume Analysis ─────────────────────────")

    if "Road/Intersection Name" not in df.columns or "Traffic Volume" not in df.columns:
        print("   [SKIP] Required columns not found.")
        return

    road = (
        df.groupby("Road/Intersection Name")["Traffic Volume"]
        .mean()
        .sort_values(ascending=False)
        .head(8)
        .round(0)
    )

    print(f"\nTop 8 roads by average traffic volume:\n{road.to_string()}")
    road.to_csv(TDIR / "top8_roads_traffic.csv", header=["Avg Traffic Volume"])

    # ── Graph 5 : Bar – Top 8 Roads ──────────────────────────────────
    fig, ax = plt.subplots(figsize=(12, 5))
    colors = plt.cm.Blues_r(np.linspace(0.2, 0.75, len(road)))
    road.plot(kind="bar", ax=ax, color=colors, edgecolor="black", linewidth=0.6)
    ax.set_title("Top 8 Roads by Average Traffic Volume", fontsize=14, fontweight="bold")
    ax.set_xlabel("Road / Intersection")
    ax.set_ylabel("Average Traffic Volume")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    for bar in ax.patches:
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 10,
            f"{int(bar.get_height()):,}",
            ha="center", va="bottom", fontsize=8
        )
    plt.xticks(rotation=45, ha="right")
    plt.tight_layout()
    fig.suptitle("Graph 5", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "05_bar_top8_roads")


# ═══════════════════════════════════════════════════════════════════════════
# F. MONTHLY CONGESTION TREND
# ═══════════════════════════════════════════════════════════════════════════

def monthly_congestion_trend(df: pd.DataFrame) -> None:
    print("\n── F. Monthly Congestion Trend ──────────────────────────────────")

    if "Date" not in df.columns or "Congestion Level" not in df.columns:
        print("   [SKIP] Required columns not found.")
        return

    df["Month"] = df["Date"].dt.to_period("M")
    monthly = df.groupby("Month")["Congestion Level"].mean().round(2)

    print(f"\nMonthly congestion (first 5 rows):\n{monthly.head()}")
    monthly.to_csv(TDIR / "monthly_congestion.csv", header=["Avg Congestion (%)"])

    # ── Graph 6 : Line – Monthly Trend ───────────────────────────────
    fig, ax = plt.subplots(figsize=(13, 5))
    x_labels = monthly.index.astype(str)
    ax.plot(x_labels, monthly.values, marker="o", linewidth=2,
            color="#2563EB", markersize=4, label="Avg Congestion")
    ax.fill_between(x_labels, monthly.values, alpha=0.12, color="#2563EB")
    ax.set_title("Monthly Average Traffic Congestion (Jan 2022 – Aug 2024)",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Month")
    ax.set_ylabel("Average Congestion (%)")
    step = max(1, len(x_labels) // 12)
    ax.set_xticks(range(0, len(x_labels), step))
    ax.set_xticklabels(x_labels[::step], rotation=60, ha="right")
    ax.legend()
    ax.grid(axis="y", linestyle="--", alpha=0.5)
    plt.tight_layout()
    fig.suptitle("Graph 6", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "06_line_monthly_congestion")


# ═══════════════════════════════════════════════════════════════════════════
# G. CORRELATION ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def correlation_analysis(df: pd.DataFrame) -> None:
    print("\n── G. Correlation Analysis ──────────────────────────────────────")

    num_cols = df.select_dtypes(include="number").columns.tolist()
    print(f"   Numeric columns : {num_cols}")

    # ── Graph 7 : Scatter – Traffic Volume vs Congestion ─────────────
    if "Traffic Volume" in df.columns and "Congestion Level" in df.columns:
        fig, ax = plt.subplots(figsize=(9, 5))
        sns.scatterplot(
            data=df, x="Traffic Volume", y="Congestion Level",
            alpha=0.35, color="#2563EB", ax=ax
        )
        # Trend line
        x = df["Traffic Volume"].dropna()
        y = df["Congestion Level"].dropna()
        common_idx = x.index.intersection(y.index)
        x, y = x[common_idx], y[common_idx]
        m, b = np.polyfit(x, y, 1)
        x_line = np.linspace(x.min(), x.max(), 200)
        ax.plot(x_line, m * x_line + b, color="#DC2626", linewidth=2,
                label=f"Trend (r ≈ {np.corrcoef(x, y)[0,1]:.3f})")
        ax.set_title("Traffic Volume vs Congestion Level", fontsize=14, fontweight="bold")
        ax.set_xlabel("Traffic Volume")
        ax.set_ylabel("Congestion Level (%)")
        ax.xaxis.set_major_formatter(mticker.FuncFormatter(lambda v, _: f"{int(v):,}"))
        ax.legend()
        plt.tight_layout()
        fig.suptitle("Graph 7", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
        _save(fig, "07_scatter_volume_vs_congestion")

    # ── Graph 8 : Correlation Heatmap ────────────────────────────────
    corr = df.select_dtypes(include="number").corr().round(2)
    print(f"\nCorrelation matrix:\n{corr}")
    corr.to_csv(TDIR / "correlation_matrix.csv")

    fig, ax = plt.subplots(figsize=(12, 8))
    mask = np.triu(np.ones_like(corr, dtype=bool), k=1)   # show full matrix
    sns.heatmap(
        corr, annot=True, cmap=PALETTE, fmt=".2f",
        linewidths=0.5, square=True, ax=ax,
        annot_kws={"size": 9}
    )
    ax.set_title("Correlation Heatmap — Numeric Features", fontsize=14, fontweight="bold")
    plt.tight_layout()
    fig.suptitle("Graph 8", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "08_heatmap_correlation")


# ═══════════════════════════════════════════════════════════════════════════
# H. WEATHER-WISE CONGESTION ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def weather_congestion(df: pd.DataFrame) -> None:
    print("\n── H. Weather-wise Congestion Analysis ─────────────────────────")

    if "Weather Conditions" not in df.columns or "Congestion Level" not in df.columns:
        print("   [SKIP] Required columns not found.")
        return

    weather = (
        df.groupby("Weather Conditions")["Congestion Level"]
        .mean()
        .sort_values(ascending=False)
        .round(2)
    )

    print(f"\nAverage congestion by weather:\n{weather.to_string()}")
    weather.to_csv(TDIR / "weather_congestion.csv", header=["Avg Congestion (%)"])

    # ── Graph 9 : Bar – Weather vs Congestion ────────────────────────
    fig, ax = plt.subplots(figsize=(10, 5))
    colors = plt.cm.RdYlGn_r(np.linspace(0.2, 0.9, len(weather)))
    weather.plot(kind="bar", ax=ax, color=colors, edgecolor="black", linewidth=0.6)
    ax.set_title("Average Congestion by Weather Conditions", fontsize=14, fontweight="bold")
    ax.set_xlabel("Weather Conditions")
    ax.set_ylabel("Average Congestion (%)")
    ax.set_ylim(0, 110)
    for bar in ax.patches:
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 0.8,
            f"{bar.get_height():.1f}%",
            ha="center", va="bottom", fontsize=9
        )
    plt.xticks(rotation=30, ha="right")
    plt.tight_layout()
    fig.suptitle("Graph 9", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "09_bar_weather_congestion")


# ═══════════════════════════════════════════════════════════════════════════
# I. ROADWORK ANALYSIS
# ═══════════════════════════════════════════════════════════════════════════

def roadwork_analysis(df: pd.DataFrame) -> None:
    print("\n── I. Roadwork vs Congestion Analysis ───────────────────────────")

    rw_col = "Roadwork and Construction Activity"
    if rw_col not in df.columns or "Congestion Level" not in df.columns:
        print("   [SKIP] Required columns not found.")
        return

    roadwork = (
        df.groupby(rw_col)["Congestion Level"]
        .mean()
        .round(2)
    )

    print(f"\nCongestion by roadwork status:\n{roadwork.to_string()}")
    roadwork.to_csv(TDIR / "roadwork_congestion.csv", header=["Avg Congestion (%)"])

    # ── Graph 10 : Bar – Roadwork vs Congestion ──────────────────────
    fig, ax = plt.subplots(figsize=(8, 5))
    colors = ["#DC2626" if "yes" in str(k).lower() else "#16A34A" for k in roadwork.index]
    roadwork.plot(kind="bar", ax=ax, color=colors, edgecolor="black", linewidth=0.7)
    ax.set_title("Average Congestion During Roadwork Conditions", fontsize=14, fontweight="bold")
    ax.set_xlabel("Roadwork Activity")
    ax.set_ylabel("Average Congestion (%)")
    ax.set_ylim(0, 110)
    for bar in ax.patches:
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 0.8,
            f"{bar.get_height():.1f}%",
            ha="center", va="bottom", fontsize=10
        )
    plt.xticks(rotation=20, ha="right")
    plt.tight_layout()
    fig.suptitle("Graph 10", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "10_bar_roadwork_congestion")


# ═══════════════════════════════════════════════════════════════════════════
# J. MULTIVARIATE — AREA-WISE STANDARDISED HEATMAP
# ═══════════════════════════════════════════════════════════════════════════

def area_multivariate_heatmap(df: pd.DataFrame) -> None:
    print("\n── J. Multivariate Area Analysis (Standardised Heatmap) ─────────")

    needed = {"Area Name", "Traffic Volume", "Average Speed", "Congestion Level"}
    if not needed.issubset(df.columns):
        missing_cols = needed - set(df.columns)
        print(f"   [SKIP] Missing columns: {missing_cols}")
        return

    area_data = df.groupby("Area Name")[
        ["Traffic Volume", "Average Speed", "Congestion Level"]
    ].mean()

    # Z-score standardisation (mean 0, std 1) so different units are comparable
    area_scaled = (area_data - area_data.mean()) / area_data.std()
    area_scaled = area_scaled.round(2)

    print(f"\nStandardised area metrics (z-scores):\n{area_scaled.to_string()}")
    area_scaled.to_csv(TDIR / "area_multivariate_zscores.csv")

    # ── Graph 11 : Heatmap – Standardised Area Analysis ─────────────
    fig, ax = plt.subplots(figsize=(10, 7))
    sns.heatmap(
        area_scaled, annot=True, cmap=PALETTE, fmt=".2f",
        linewidths=0.5, ax=ax, annot_kws={"size": 9},
        cbar_kws={"label": "Z-score"}
    )
    ax.set_title(
        "Area-wise Traffic Analysis — Standardised (Z-score)\n"
        "(Traffic Volume · Average Speed · Congestion Level)",
        fontsize=13, fontweight="bold"
    )
    plt.tight_layout()
    fig.suptitle("Graph 11", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "11_heatmap_area_multivariate")


# ═══════════════════════════════════════════════════════════════════════════
# PUBLIC ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════

def run() -> None:
    df = load_and_inspect()

    outlier_analysis(df)
    univariate_analysis(df)
    area_congestion(df)
    road_traffic_volume(df)
    monthly_congestion_trend(df)
    correlation_analysis(df)
    weather_congestion(df)
    roadwork_analysis(df)
    area_multivariate_heatmap(df)

    print("\n   ✓  Primary traffic analysis complete — 11 graphs saved.")
