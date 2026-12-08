"""Run all 19 analyses non-interactively (headless / no GUI)."""
import matplotlib
matplotlib.use("Agg")          # no display needed
import os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from pathlib import Path
Path("outputs/graphs").mkdir(parents=True, exist_ok=True)
Path("outputs/tables").mkdir(parents=True, exist_ok=True)

from analysis import main_traffic, station_crashes, crash_trend, violations

print("=" * 60)
print("  DATASET 1: Primary Traffic (Graphs 1-11)")
print("=" * 60)
main_traffic.run()

print("\n" + "=" * 60)
print("  DATASET 2: Station-wise Crashes (Graphs 12-13)")
print("=" * 60)
station_crashes.run()

print("\n" + "=" * 60)
print("  DATASET 3: Annual Crash Trend (Graphs 14-16)")
print("=" * 60)
crash_trend.run()

print("\n" + "=" * 60)
print("  DATASET 4: Traffic Violations (Graphs 17-19)")
print("=" * 60)
violations.run()

print("\n" + "=" * 60)
print("  ALL 19 ANALYSES COMPLETE!")
print("  Graphs saved in: outputs/graphs/")
print("=" * 60)
