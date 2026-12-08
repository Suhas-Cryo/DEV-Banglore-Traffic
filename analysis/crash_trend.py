from __future__ import annotations
"""
=============================================================================
  MODULE 3 — ANNUAL CRASH TREND ANALYSIS (2007–2025)
  File : bengaluru_crashes_trend_2007_2025.csv
  Graphs: 14 (Annual line), 15 (YoY change bar), 16 (Regression prediction)
=============================================================================

  NOTE: Column names are detected automatically at runtime.

  Expected fields (adjust COLUMN_CANDIDATES if names differ):
      Year            → year
      Total Crashes   → total_crashes
      People Killed   → killed
=============================================================================
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
from sklearn.linear_model import LinearRegression
from pathlib import Path

RAW  = Path("data/raw/a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv")
GDIR = Path("outputs/graphs")
TDIR = Path("outputs/tables")

SAVE_DPI = 300

COLUMN_CANDIDATES = {
    "year": ["Year", "year", "YEAR"],
    "total_crashes": [
        "Total Crashes", "total_crashes", "Total crashes",
        "Accidents", "Total Accidents", "total accidents", "Total"
    ],
    "killed": [
        "People Killed", "people_killed", "Killed", "killed",
        "Deaths", "Fatalities", "People killed"
    ],
}


def _resolve_columns(df: pd.DataFrame) -> dict:
    resolved = {}
    for key, candidates in COLUMN_CANDIDATES.items():
        for cand in candidates:
            if cand in df.columns:
                resolved[key] = cand
                break
    return resolved


def _save(fig: plt.Figure, name: str) -> None:
    path = GDIR / f"{name}.png"
    fig.savefig(path, dpi=SAVE_DPI, bbox_inches="tight")
    print(f"   Saved → {path}")
    plt.close(fig)


# ═══════════════════════════════════════════════════════════════════════════
# LOAD AND INSPECT
# ═══════════════════════════════════════════════════════════════════════════

def load_and_inspect() -> tuple[pd.DataFrame, dict]:
    if not RAW.exists():
        raise FileNotFoundError(
            f"\n[ERROR] Dataset not found: {RAW}\n"
            "Place 'bengaluru_crashes_trend_2007_2025.csv' inside data/raw/ and re-run."
        )

    crash = pd.read_csv(RAW)
    crash.columns = crash.columns.str.strip()

    print(f"\nShape      : {crash.shape[0]:,} rows × {crash.shape[1]} columns")
    print(f"\nActual column names:\n  {crash.columns.tolist()}")
    print(f"\nFirst 5 rows:\n{crash.head()}")

    cols = _resolve_columns(crash)
    print(f"\nResolved column mapping: {cols}")

    if "year" in cols:
        crash[cols["year"]] = pd.to_numeric(crash[cols["year"]], errors="coerce")
    if "total_crashes" in cols:
        crash[cols["total_crashes"]] = pd.to_numeric(
            crash[cols["total_crashes"]].astype(str).str.replace(",", "", regex=False),
            errors="coerce",
        )
    if "killed" in cols:
        crash[cols["killed"]] = pd.to_numeric(crash[cols["killed"]], errors="coerce")

    crash = crash.sort_values(cols.get("year", crash.columns[0]))
    return crash, cols


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 1 — ANNUAL CRASH & FATALITY TREND
# ═══════════════════════════════════════════════════════════════════════════

def annual_crash_trend(crash: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 1 : Annual Crash & Fatality Trend ────────────────")

    if "year" not in cols or "total_crashes" not in cols:
        print("   [SKIP] Year / Total Crashes columns not resolved.")
        return

    yr = cols["year"]
    tc = cols["total_crashes"]
    kl = cols.get("killed")

    crash[[yr, tc]].to_csv(TDIR / "annual_crash_trend.csv", index=False)

    # ── Graph 14 : Line – Annual Crashes (and Killed) ─────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    ax.plot(crash[yr], crash[tc], marker="o", linewidth=2,
            color="#2563EB", label="Total Crashes", markersize=5)

    if kl and kl in crash.columns:
        ax.plot(crash[yr], crash[kl], marker="s", linewidth=2,
                color="#DC2626", label="People Killed", markersize=5)

    ax.set_title("Annual Road Accident Trends — Bengaluru (2007–2025)",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Year")
    ax.set_ylabel("Number of Records")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    ax.set_xticks(crash[yr].dropna().astype(int))
    ax.tick_params(axis="x", rotation=45)
    ax.legend()
    ax.grid(axis="y", linestyle="--", alpha=0.5)
    plt.tight_layout()
    fig.suptitle("Graph 14", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "14_line_annual_crash_trend")


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 2 — YEAR-ON-YEAR PERCENTAGE CHANGE
# ═══════════════════════════════════════════════════════════════════════════

def yoy_change(crash: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 2 : Year-on-Year Percentage Change ───────────────")

    if "year" not in cols or "total_crashes" not in cols:
        print("   [SKIP] Year / Total Crashes columns not resolved.")
        return

    yr = cols["year"]
    tc = cols["total_crashes"]

    crash = crash.copy()
    crash["YoY Change (%)"] = crash[tc].pct_change() * 100
    crash["YoY Change (%)"] = crash["YoY Change (%)"].round(2)

    print(f"\nYear-on-Year changes:\n{crash[[yr, tc, 'YoY Change (%)']].dropna().to_string(index=False)}")
    crash[[yr, tc, "YoY Change (%)"]].to_csv(TDIR / "crash_yoy_change.csv", index=False)

    plot_df = crash.dropna(subset=["YoY Change (%)"])

    # ── Graph 15 : Bar – YoY Change ──────────────────────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    colors = ["#DC2626" if v > 0 else "#16A34A" for v in plot_df["YoY Change (%)"]]
    ax.bar(plot_df[yr], plot_df["YoY Change (%)"], color=colors,
           edgecolor="black", linewidth=0.6)
    ax.axhline(0, color="black", linewidth=1.2)
    ax.set_title("Year-on-Year Change in Road Crashes (Bengaluru)",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Year")
    ax.set_ylabel("Percentage Change (%)")
    ax.set_xticks(plot_df[yr].astype(int))
    ax.tick_params(axis="x", rotation=45)
    ax.grid(axis="y", linestyle="--", alpha=0.4)
    plt.tight_layout()
    fig.suptitle("Graph 15", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "15_bar_yoy_crash_change")


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 3 — LINEAR REGRESSION PREDICTION
# ═══════════════════════════════════════════════════════════════════════════

def regression_prediction(crash: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 3 : Linear Regression Prediction (2026–2027) ────")

    if "year" not in cols or "total_crashes" not in cols:
        print("   [SKIP] Year / Total Crashes columns not resolved.")
        return

    yr = cols["year"]
    tc = cols["total_crashes"]

    # Train on 2021–2025 (5 completed annual observations)
    train = crash[
        (crash[yr] >= 2021) & (crash[yr] <= 2025)
    ].dropna(subset=[yr, tc])

    if len(train) < 2:
        print("   [SKIP] Fewer than 2 training records found in 2021–2025.")
        return

    X_train = train[[yr]]
    y_train = train[tc]

    model = LinearRegression()
    model.fit(X_train, y_train)

    r2 = model.score(X_train, y_train)
    print(f"\n   Model: Crashes = {model.coef_[0]:.1f} × Year + {model.intercept_:.1f}")
    print(f"   Training R² = {r2:.4f}  (trained on {len(train)} observations: 2021–2025)")
    print("   ⚠  Baseline model only — do NOT use for operational forecasting.")

    future = pd.DataFrame({yr: [2026, 2027]})
    preds  = model.predict(future)

    for y_val, p in zip(future[yr], preds):
        print(f"   Predicted {int(y_val)}: {round(p):,} crashes")

    pred_df = pd.DataFrame({"Year": future[yr].values, "Predicted Crashes": np.round(preds).astype(int)})
    pred_df.to_csv(TDIR / "crash_regression_predictions.csv", index=False)

    # ── Graph 16 : Actual vs Predicted ───────────────────────────────
    fig, ax = plt.subplots(figsize=(11, 5))

    # All historical data (grey background)
    ax.plot(crash[yr], crash[tc], marker="o", linewidth=1.5,
            color="#6B7280", alpha=0.5, label="Historical (all years)", markersize=4)

    # Training window
    ax.plot(train[yr], y_train, marker="o", linewidth=2.5,
            color="#2563EB", label="Training data (2021–2025)", markersize=6)

    # Predictions
    ax.plot(future[yr], preds, marker="^", linewidth=2.5,
            linestyle="--", color="#DC2626", label="Predicted (2026–2027)", markersize=8)

    # Annotate predicted values
    for y_val, p in zip(future[yr], preds):
        ax.annotate(f"{int(round(p)):,}",
                    xy=(y_val, p), xytext=(0, 12),
                    textcoords="offset points", ha="center", fontsize=10,
                    color="#DC2626", fontweight="bold")

    ax.set_title("Annual Road Crash Prediction — Linear Regression",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Year")
    ax.set_ylabel("Number of Crashes")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    ax.legend()
    ax.grid(axis="y", linestyle="--", alpha=0.4)
    plt.tight_layout()
    fig.suptitle("Graph 16", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "16_regression_crash_prediction")


# ═══════════════════════════════════════════════════════════════════════════
# PUBLIC ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════

def run() -> None:
    crash, cols = load_and_inspect()

    annual_crash_trend(crash, cols)
    yoy_change(crash, cols)
    regression_prediction(crash, cols)

    print("\n   ✓  Annual crash trend analysis complete — 3 graphs saved.")
