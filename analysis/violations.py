from __future__ import annotations
"""
=============================================================================
  MODULE 4 — TRAFFIC VIOLATIONS ANALYSIS
  File : bengaluru_traffic_violations.csv
  Graphs: 17 (Yearly violations line), 18 (Fine collection bar),
          19 (Cases vs fines scatter)
=============================================================================

  NOTE: Column names are detected automatically at runtime.
        KTC Act blank fields are preserved as NaN (not filled with 0).

  Expected fields (adjust COLUMN_CANDIDATES if names differ):
      Year        → year
      Total Cases → total_cases
      Total Fine  → total_fine
=============================================================================
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import seaborn as sns
from pathlib import Path

RAW  = Path("data/raw/169b0ea2-4092-4d78-b450-ae39ad2d8197.csv")
GDIR = Path("outputs/graphs")
TDIR = Path("outputs/tables")

SAVE_DPI = 300

COLUMN_CANDIDATES = {
    "year": ["Year", "year", "YEAR"],
    "total_cases": [
        "Total Cases", "total_cases", "Total cases",
        "Cases Booked", "Total Violations", "Violations",
        "Total Booked Cases", "Total Cases Booked"
    ],
    "total_fine": [
        "Total Fine", "total_fine", "Total fine",
        "Fine Collection", "Fines Collected", "Fine Amount",
        "Total Fine Collected (Rs)", "Total Fine (Rs)",
        "Total Fine Collected"
    ],
}

# Category columns to look for (grouped bar chart)
CATEGORY_CANDIDATES = [
    "Helmet", "Signal", "Over Speed", "Drunk Driving",
    "Mobile Phone", "Seat Belt", "Wrong Lane"
]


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
            "Place 'bengaluru_traffic_violations.csv' inside data/raw/ and re-run."
        )

    # Keep_default_na=True preserves blanks as NaN (important for KTC Act fields)
    vio = pd.read_csv(RAW, keep_default_na=True)
    vio.columns = vio.columns.str.strip()

    print(f"\nShape      : {vio.shape[0]:,} rows × {vio.shape[1]} columns")
    print(f"\nActual column names:\n  {vio.columns.tolist()}")
    print(f"\nFirst 5 rows:\n{vio.head()}")
    print(f"\nMissing values per column:\n{vio.isnull().sum().to_string()}")
    print("\n   NOTE: Blank KTC Act fields are kept as NaN (not replaced with 0)")

    cols = _resolve_columns(vio)
    print(f"\nResolved column mapping: {cols}")

    if "year" in cols:
        vio[cols["year"]] = pd.to_numeric(vio[cols["year"]], errors="coerce")
    if "total_cases" in cols:
        vio[cols["total_cases"]] = pd.to_numeric(vio[cols["total_cases"]], errors="coerce")
    if "total_fine" in cols:
        vio[cols["total_fine"]] = pd.to_numeric(vio[cols["total_fine"]], errors="coerce")

    vio = vio.sort_values(cols.get("year", vio.columns[0]))
    return vio, cols


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 1 — YEARLY VIOLATIONS TREND
# ═══════════════════════════════════════════════════════════════════════════

def yearly_violations(vio: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 1 : Yearly Traffic Violations Trend ─────────────")

    if "year" not in cols or "total_cases" not in cols:
        print("   [SKIP] Year / Total Cases columns not resolved.")
        return

    yr = cols["year"]
    tc = cols["total_cases"]

    vio[[yr, tc]].to_csv(TDIR / "yearly_violations.csv", index=False)

    # ── Graph 17 : Line – Yearly Violations ──────────────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    ax.plot(vio[yr], vio[tc], marker="o", linewidth=2.5,
            color="#7C3AED", markersize=6, label="Total Violation Cases")
    ax.fill_between(vio[yr], vio[tc], alpha=0.12, color="#7C3AED")

    # Annotate each data point
    for _, row in vio.dropna(subset=[yr, tc]).iterrows():
        ax.annotate(
            f"{int(row[tc]):,}",
            xy=(row[yr], row[tc]),
            xytext=(0, 9),
            textcoords="offset points",
            ha="center", fontsize=8, color="#7C3AED"
        )

    ax.set_title("Yearly Traffic Violations in Bengaluru",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Year")
    ax.set_ylabel("Number of Cases")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    ax.set_xticks(vio[yr].dropna().astype(int))
    ax.tick_params(axis="x", rotation=45)
    ax.legend()
    ax.grid(axis="y", linestyle="--", alpha=0.4)
    plt.tight_layout()
    fig.suptitle("Graph 17", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "17_line_yearly_violations")


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 2 — FINE COLLECTION BY YEAR
# ═══════════════════════════════════════════════════════════════════════════

def fine_collection(vio: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 2 : Yearly Fine Collection ──────────────────────")

    if "year" not in cols or "total_fine" not in cols:
        print("   [SKIP] Year / Total Fine columns not resolved.")
        return

    yr = cols["year"]
    tf = cols["total_fine"]

    plot_df = vio.dropna(subset=[yr, tf])
    plot_df.to_csv(TDIR / "yearly_fine_collection.csv", index=False)

    # ── Graph 18 : Bar – Fine Collection ─────────────────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    colors = plt.cm.Purples(np.linspace(0.4, 0.9, len(plot_df)))
    ax.bar(plot_df[yr], plot_df[tf], color=colors,
           edgecolor="black", linewidth=0.6)
    ax.set_title("Yearly Traffic Fine Collection — Bengaluru",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Year")
    ax.set_ylabel("Fine Collection (₹)")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"₹{int(x):,}"))
    ax.set_xticks(plot_df[yr].astype(int))
    ax.tick_params(axis="x", rotation=45)
    plt.tight_layout()
    fig.suptitle("Graph 18", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "18_bar_fine_collection")


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 3 — CASES vs FINES SCATTER
# ═══════════════════════════════════════════════════════════════════════════

def cases_vs_fines(vio: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 3 : Violation Cases vs Fine Collection ──────────")

    if "total_cases" not in cols or "total_fine" not in cols:
        print("   [SKIP] Total Cases / Total Fine columns not resolved.")
        return

    tc = cols["total_cases"]
    tf = cols["total_fine"]
    yr = cols.get("year")

    plot_df = vio.dropna(subset=[tc, tf])

    # Pearson correlation
    corr_val = plot_df[tc].corr(plot_df[tf])
    print(f"\n   Pearson correlation (Cases vs Fine): {corr_val:.4f}")

    # ── Graph 19 : Scatter ────────────────────────────────────────────
    fig, ax = plt.subplots(figsize=(9, 5))
    scatter = ax.scatter(
        plot_df[tc], plot_df[tf],
        c=plot_df[yr] if yr else "steelblue",
        cmap="plasma", s=80, edgecolors="black", linewidths=0.5, zorder=3
    )

    if yr:
        plt.colorbar(scatter, ax=ax, label="Year")
        for _, row in plot_df.iterrows():
            ax.annotate(str(int(row[yr])),
                        (row[tc], row[tf]),
                        textcoords="offset points", xytext=(4, 4), fontsize=8)

    # Trend line
    if len(plot_df) >= 2:
        m, b = np.polyfit(plot_df[tc], plot_df[tf], 1)
        x_line = np.linspace(plot_df[tc].min(), plot_df[tc].max(), 200)
        ax.plot(x_line, m * x_line + b, color="#DC2626", linewidth=2,
                linestyle="--", label=f"Trend (r = {corr_val:.3f})")
        ax.legend()

    ax.set_title("Traffic Violation Cases vs Fine Collection",
                 fontsize=14, fontweight="bold")
    ax.set_xlabel("Total Violation Cases")
    ax.set_ylabel("Total Fine Collection (₹)")
    ax.xaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"₹{int(x):,}"))
    ax.grid(linestyle="--", alpha=0.4)
    plt.tight_layout()
    fig.suptitle("Graph 19", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "19_scatter_cases_vs_fines")


# ═══════════════════════════════════════════════════════════════════════════
# PUBLIC ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════

def run() -> None:
    vio, cols = load_and_inspect()

    yearly_violations(vio, cols)
    fine_collection(vio, cols)
    cases_vs_fines(vio, cols)

    print("\n   ✓  Traffic violations analysis complete — 3 graphs saved.")
