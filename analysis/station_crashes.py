from __future__ import annotations
"""
=============================================================================
  MODULE 2 — STATION-WISE CRASH ANALYSIS (2025)
  File : btp_2025_station_wise.csv
  Graphs: 12 (Stacked bar), 13 (Top-10 stations bar)
=============================================================================

  NOTE: Column names are detected automatically at runtime.
        Run once to see your actual headers, then verify the mapping below.

  Expected fields (adjust COLUMN_MAP if your CSV uses different names):
      Zone          → zone
      Sub-division  → subdivision
      Station       → station
      Fatal crashes → fatal
      Non-fatal     → nonfatal
      Total crashes → total
=============================================================================
"""

import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np
from pathlib import Path

RAW  = Path("data/raw/btp_2025_station_wise.csv")
GDIR = Path("outputs/graphs")
TDIR = Path("outputs/tables")

SAVE_DPI = 300

# ── Flexible column name mapping ──────────────────────────────────────────
# Keys   = canonical names used in this script.
# Values = possible column names found in the CSV (first match wins).
COLUMN_CANDIDATES = {
    "zone":      ["Zone", "zone", "ZONE", "Police Zone"],
    "station":   ["Station", "station", "STATION", "Police Station"],
    "fatal":     ["2025-Fatal crashes", "2025 fatal crashes", "Fatal Crashes", "fatal_crashes",
                  "Fatal", "fatal", "FATAL"],
    "nonfatal":  ["2025-Non Fatal", "2025 non-fatal crashes", "Non-Fatal Crashes",
                  "non_fatal_crashes", "NonFatal", "non-fatal", "Non Fatal"],
    "total":     ["2025-Total crashes", "2025 total crashes", "Total Crashes", "total_crashes",
                  "Total", "total", "TOTAL"],
}


def _resolve_columns(df: pd.DataFrame) -> dict:
    """Return a dict mapping canonical → actual column name."""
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
            "Place 'btp_2025_station_wise.csv' inside data/raw/ and re-run."
        )

    btp = pd.read_csv(RAW)
    btp.columns = btp.columns.str.strip()

    print(f"\nShape      : {btp.shape[0]:,} rows × {btp.shape[1]} columns")
    print(f"\nActual column names:\n  {btp.columns.tolist()}")
    print(f"\nFirst 5 rows:\n{btp.head()}")

    cols = _resolve_columns(btp)
    print(f"\nResolved column mapping: {cols}")

    # ── Remove subtotal/total/grand-total rows ─────────────────────────
    if "station" in cols:
        sc = cols["station"]
        before = len(btp)
        btp = btp[
            ~btp[sc].astype(str).str.contains(
                r"total|subtotal|grand", case=False, na=False, regex=True
            )
        ].copy()
        print(f"   Removed {before - len(btp)} subtotal/total rows → {len(btp):,} station records")

    # ── Coerce numeric columns ─────────────────────────────────────────
    for key in ("fatal", "nonfatal", "total"):
        if key in cols:
            btp[cols[key]] = pd.to_numeric(btp[cols[key]], errors="coerce")

    return btp, cols


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 1 — ZONE-WISE FATAL vs NON-FATAL CRASHES
# ═══════════════════════════════════════════════════════════════════════════

def zone_crash_analysis(btp: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 1 : Zone-wise Fatal vs Non-Fatal Crashes ─────────")

    if not all(k in cols for k in ("zone", "fatal", "nonfatal")):
        print("   [SKIP] Zone / fatal / non-fatal columns not resolved.")
        return

    zone = btp.groupby(cols["zone"])[
        [cols["fatal"], cols["nonfatal"]]
    ].sum().rename(columns={
        cols["fatal"]:    "Fatal Crashes",
        cols["nonfatal"]: "Non-Fatal Crashes"
    })

    zone["Total"] = zone["Fatal Crashes"] + zone["Non-Fatal Crashes"]
    zone = zone.sort_values("Total", ascending=False)

    print(f"\nZone-wise crash summary:\n{zone.to_string()}")
    zone.to_csv(TDIR / "zone_crashes_2025.csv")

    # ── Graph 12 : Stacked bar ────────────────────────────────────────
    fig, ax = plt.subplots(figsize=(11, 5))
    zone[["Non-Fatal Crashes", "Fatal Crashes"]].plot(
        kind="bar", stacked=True, ax=ax,
        color=["#2563EB", "#DC2626"],
        edgecolor="black", linewidth=0.6
    )
    ax.set_title("Zone-wise Road Crashes in Bengaluru (2025)", fontsize=14, fontweight="bold")
    ax.set_xlabel("Police Zone")
    ax.set_ylabel("Number of Crashes")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    plt.xticks(rotation=0)
    ax.legend(loc="upper right")
    plt.tight_layout()
    fig.suptitle("Graph 12", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "12_stackedbar_zone_crashes")


# ═══════════════════════════════════════════════════════════════════════════
# ANALYSIS 2 — TOP 10 STATIONS BY TOTAL CRASHES
# ═══════════════════════════════════════════════════════════════════════════

def top_stations(btp: pd.DataFrame, cols: dict) -> None:
    print("\n── Analysis 2 : Top 10 Stations by Total Crashes ─────────────")

    if not all(k in cols for k in ("station", "total")):
        print("   [SKIP] Station / total columns not resolved.")
        return

    top10 = btp.sort_values(cols["total"], ascending=False).head(10)

    print(f"\nTop 10 stations:\n{top10[[cols['station'], cols['total']]].to_string(index=False)}")
    top10.to_csv(TDIR / "top10_stations_crashes.csv", index=False)

    # ── Graph 13 : Bar – Top 10 Stations ─────────────────────────────
    fig, ax = plt.subplots(figsize=(12, 5))
    colors = plt.cm.Reds_r(np.linspace(0.2, 0.75, 10))
    ax.bar(top10[cols["station"]], top10[cols["total"]], color=colors, edgecolor="black", linewidth=0.6)
    ax.set_title("Top 10 Police Stations by Road Crashes (2025)", fontsize=14, fontweight="bold")
    ax.set_xlabel("Police Station")
    ax.set_ylabel("Total Crashes")
    ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, _: f"{int(x):,}"))
    for bar in ax.patches:
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 0.5,
            f"{int(bar.get_height()):,}",
            ha="center", va="bottom", fontsize=9
        )
    plt.xticks(rotation=45, ha="right")
    plt.tight_layout()
    fig.suptitle("Graph 13", x=0.01, y=0.99, ha="left", fontsize=8, color="grey")
    _save(fig, "13_bar_top10_stations")


# ═══════════════════════════════════════════════════════════════════════════
# PUBLIC ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════

def run() -> None:
    btp, cols = load_and_inspect()

    zone_crash_analysis(btp, cols)
    top_stations(btp, cols)

    print("\n   ✓  Station-wise crash analysis complete — 2 graphs saved.")
