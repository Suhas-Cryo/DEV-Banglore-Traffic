const GRAPHS = [
  {
    id: 1,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Traffic Volume Distribution",
    chartType: "Histogram",
    image: "outputs/graphs/01_hist_traffic_volume.png",
    whatItShows:
      "Displays the frequency distribution of daily/interval vehicle counts across all 8,936 observations in the primary Bengaluru traffic dataset.",
    findings:
      "The interquartile range spans from Q1 = 19,413 to Q3 = 38,058.5 vehicles (IQR = 18,645.5). Most corridors operate in the 19k–38k range, while a right tail extends past the upper IQR fence of 66,026.75 vehicles.",
    takeaway:
      "Bengaluru's arterial network experiences wide volume variance, with a small high-demand tail (24 extreme readings) driving peak corridor stress.",
    metrics: [
      { label: "Records", value: "8,936" },
      { label: "Q1 – Q3", value: "19,413 – 38,059" },
      { label: "Upper Fence", value: "66,026.75" }
    ]
  },
  {
    id: 2,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Congestion Level Distribution",
    chartType: "Histogram",
    image: "outputs/graphs/02_hist_congestion_level.png",
    whatItShows:
      "Shows how congestion percentages are distributed across all recorded road observations, highlighting how frequently roads hit saturation.",
    findings:
      "Congestion is heavily skewed toward high saturation: Q1 is 64.29% and Q3 reaches 100.00% (IQR = 35.71%). Only 3 records (0.03%) fall outside the IQR fences.",
    takeaway:
      "A large share of observations sit near or at 100% congestion, confirming chronic capacity saturation rather than isolated bottlenecks.",
    metrics: [
      { label: "Q1", value: "64.29%" },
      { label: "Q3", value: "100.00%" },
      { label: "IQR", value: "35.71%" }
    ]
  },
  {
    id: 3,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Traffic Volume Outlier Detection",
    chartType: "Boxplot",
    image: "outputs/graphs/03_boxplot_traffic_volume.png",
    whatItShows:
      "Uses the 1.5 × IQR rule to identify extreme high-volume traffic readings without removing them from the dataset.",
    findings:
      "Out of 8,936 records, 24 observations (0.27%) exceed the upper fence of 66,026.75 vehicles. The lower fence is -8,555.25, so there are no lower-tail outliers.",
    takeaway:
      "Extreme traffic surges are rare but real peak-load events; per project methodology, outliers are flagged for inspection rather than dropped.",
    metrics: [
      { label: "Outliers", value: "24 (0.27%)" },
      { label: "IQR", value: "18,645.5" },
      { label: "Upper Fence", value: "66,026.75" }
    ]
  },
  {
    id: 4,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Average Congestion by Area",
    chartType: "Bar Chart",
    image: "outputs/graphs/04_bar_area_congestion.png",
    whatItShows:
      "Compares mean congestion levels (%) across Bengaluru's 8 major monitored zones from highest to lowest.",
    findings:
      "Koramangala (93.99%), M.G. Road (90.58%), and Indiranagar (87.64%) lead the city, whereas Electronic City (54.45%) and Yeshwanthpur (62.37%) record significantly lower average congestion.",
    takeaway:
      "Central and inner-ring commercial hubs experience nearly 40 percentage points higher congestion than peripheral tech corridors like Electronic City.",
    metrics: [
      { label: "Highest", value: "Koramangala (93.99%)" },
      { label: "2nd Highest", value: "M.G. Road (90.58%)" },
      { label: "Lowest", value: "Electronic City (54.45%)" }
    ]
  },
  {
    id: 5,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Top 8 Roads by Traffic Volume",
    chartType: "Bar Chart",
    image: "outputs/graphs/05_bar_top8_roads.png",
    whatItShows:
      "Ranks the 8 busiest roads and junctions in the primary dataset by average recorded vehicle volume.",
    findings:
      "Sony World Junction tops the list at 41,471 vehicles, closely followed by Sarjapur Road (40,190), Trinity Circle (35,350), and Anil Kumble Circle (35,252).",
    takeaway:
      "South-east and CBD junctions carry the heaviest sustained loads, aligning directly with Koramangala and M.G. Road's top congestion rankings.",
    metrics: [
      { label: "#1 Junction", value: "Sony World (41,471)" },
      { label: "#2 Corridor", value: "Sarjapur Rd (40,190)" },
      { label: "#3 Junction", value: "Trinity Circle (35,350)" }
    ]
  },
  {
    id: 6,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Monthly Average Congestion Trend",
    chartType: "Line Chart",
    image: "outputs/graphs/06_line_monthly_congestion.png",
    whatItShows:
      "Tracks city-wide monthly average congestion (%) from January 2022 through August 2024 to reveal seasonality or long-term shifts.",
    findings:
      "Monthly congestion stays tightly banded between 77.41% (Feb 2023) and 84.20% (Feb 2024), hovering around ~80–82% across all three years.",
    takeaway:
      "Congestion in Bengaluru is structural and year-round rather than seasonal, with minimal relief across winter or summer months.",
    metrics: [
      { label: "Peak Month", value: "Feb 2024 (84.20%)" },
      { label: "Lowest Month", value: "Feb 2023 (77.41%)" },
      { label: "Span", value: "Jan 2022 – Aug 2024" }
    ]
  },
  {
    id: 7,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Traffic Volume vs Congestion Level",
    chartType: "Scatter Plot",
    image: "outputs/graphs/07_scatter_volume_vs_congestion.png",
    whatItShows:
      "Plots individual observations of Traffic Volume against Congestion Level (%) to visualize the relationship and saturation ceiling.",
    findings:
      "There is a strong positive correlation (r = 0.84). Congestion rises steeply with volume and plateaus at the 100% cap once corridors hit capacity.",
    takeaway:
      "Volume growth rapidly pushes corridors to full saturation; once at 100%, additional vehicles translate into longer queues and higher Travel Time Index.",
    metrics: [
      { label: "Correlation (r)", value: "+0.84" },
      { label: "Cap", value: "100% Saturation" },
      { label: "Points", value: "8,936" }
    ]
  },
  {
    id: 8,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Multivariate Correlation Heatmap",
    chartType: "Heatmap",
    image: "outputs/graphs/08_heatmap_correlation.png",
    whatItShows:
      "Displays Pearson correlation coefficients across all 11 numerical traffic, capacity, environmental, and compliance variables.",
    findings:
      "Congestion correlates strongly with Road Capacity Utilization (0.87), Traffic Volume (0.84), Environmental Impact (0.84), and Travel Time Index (0.75), and negatively with Pedestrian & Cyclist Count (-0.74).",
    takeaway:
      "Public Transport Usage (r ≈ 0.00) and Signal Compliance (r ≈ 0.00) show near-zero linear correlation in this dataset, while capacity utilization and volume dominate congestion.",
    metrics: [
      { label: "Top Positive", value: "Capacity Util (+0.87)" },
      { label: "Volume Link", value: "+0.84" },
      { label: "Top Negative", value: "Ped/Cyclist (-0.74)" }
    ]
  },
  {
    id: 9,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Average Congestion by Weather Condition",
    chartType: "Bar Chart",
    image: "outputs/graphs/09_bar_weather_congestion.png",
    whatItShows:
      "Compares average congestion (%) across five weather categories: Windy, Fog, Clear, Rain, and Overcast.",
    findings:
      "Averages vary by only 2.07 percentage points: Windy (82.37%), Fog (81.61%), Clear (80.72%), Rain (80.54%), and Overcast (80.30%).",
    takeaway:
      "Baseline congestion is so consistently high (~80–82%) that weather conditions produce only minor shifts in aggregate daily averages.",
    metrics: [
      { label: "Highest", value: "Windy (82.37%)" },
      { label: "Clear", value: "80.72%" },
      { label: "Spread", value: "2.07 pp" }
    ]
  },
  {
    id: 10,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Congestion During Roadwork Activity",
    chartType: "Bar Chart",
    image: "outputs/graphs/10_bar_roadwork_congestion.png",
    whatItShows:
      "Compares mean congestion (%) when roadwork and construction activity is reported ('Yes') versus absent ('No').",
    findings:
      "Both conditions show virtually identical averages: 80.82% without roadwork versus 80.78% with roadwork.",
    takeaway:
      "At the city-wide aggregate level, roadwork alone does not separate congested from uncongested days because baseline demand already saturates key corridors.",
    metrics: [
      { label: "No Roadwork", value: "80.82%" },
      { label: "With Roadwork", value: "80.78%" },
      { label: "Difference", value: "0.04 pp" }
    ]
  },
  {
    id: 11,
    category: "main_traffic",
    dataset: "Primary Traffic (2022–2024)",
    module: "main_traffic.py",
    title: "Area-wise Standardised Z-Score Heatmap",
    chartType: "Heatmap",
    image: "outputs/graphs/11_heatmap_area_multivariate.png",
    whatItShows:
      "Standardises Traffic Volume, Average Speed, and Congestion Level into Z-scores so all 8 areas can be compared on a common scale.",
    findings:
      "Koramangala scores worst across all three dimensions (+1.63 volume, -1.49 speed, +1.22 congestion), while Electronic City scores best (-1.26 volume, +1.26 speed, -1.60 congestion).",
    takeaway:
      "Z-score profiling clearly separates high-stress central hubs (Koramangala, M.G. Road, Indiranagar) from faster-flowing outer zones (Electronic City, Yeshwanthpur).",
    metrics: [
      { label: "Most Stressed", value: "Koramangala (+1.63 Vol)" },
      { label: "Fastest Flow", value: "Electronic City (+1.26 Spd)" },
      { label: "Metrics", value: "3 Z-Scored KPIs" }
    ]
  },
  {
    id: 12,
    category: "station_crashes",
    dataset: "BTP Station-wise Crashes (2025)",
    module: "station_crashes.py",
    title: "Zone-wise Fatal vs Non-Fatal Crashes (2025)",
    chartType: "Stacked Bar Chart",
    image: "outputs/graphs/12_stackedbar_zone_crashes.png",
    whatItShows:
      "Breaks down 2025 road crashes across Bengaluru Traffic Police's 4 zones into Fatal and Non-Fatal incidents.",
    findings:
      "North Zone leads with 1,603 total crashes (286 fatal, 1,317 non-fatal), followed by West (1,236; 157 fatal), South (1,159; 194 fatal), and East (892; 170 fatal) — totaling 4,890 zone-attributed crashes (807 fatal).",
    takeaway:
      "North Zone accounts for nearly one-third of all crashes and 35.4% of fatalities across the four zones, making it the highest-priority enforcement zone.",
    metrics: [
      { label: "North Zone", value: "1,603 (286 Fatal)" },
      { label: "West Zone", value: "1,236 (157 Fatal)" },
      { label: "Zone Total", value: "4,890 (807 Fatal)" }
    ]
  },
  {
    id: 13,
    category: "station_crashes",
    dataset: "BTP Station-wise Crashes (2025)",
    module: "station_crashes.py",
    title: "Top 10 Police Stations by Crashes (2025)",
    chartType: "Bar Chart",
    image: "outputs/graphs/13_bar_top10_stations.png",
    whatItShows:
      "Ranks the 10 BTP traffic police stations with the highest total crash counts in 2025.",
    findings:
      "K R Puram recorded the most total crashes (267; 34 fatal), followed by Yalahanka (257; 54 fatal), Chikkajala (214; 48 fatal), and Kengeri (200; 26 fatal).",
    takeaway:
      "Outer-ring and highway-linked jurisdictions (K R Puram, Yalahanka, Chikkajala, Electronic City) exhibit both high crash volumes and elevated fatality counts.",
    metrics: [
      { label: "#1 Total", value: "K R Puram (267)" },
      { label: "Highest Fatal", value: "Yalahanka (54 Fatal)" },
      { label: "#3 Station", value: "Chikkajala (214)" }
    ]
  },
  {
    id: 14,
    category: "crash_trend",
    dataset: "Annual Crash Trend (2007–2025)",
    module: "crash_trend.py",
    title: "Annual Crash & Fatality Trend (2007–2025)",
    chartType: "Line Chart",
    image: "outputs/graphs/14_line_annual_crash_trend.png",
    whatItShows:
      "Traces total annual road crashes in Bengaluru across a 19-year span from 2007 to 2025.",
    findings:
      "Crashes declined from 8,426 in 2007 to 4,828 in 2015, spiked to 7,506 in 2016, dipped to pandemic lows of 3,236 (2020) and 3,213 (2021), and rebounded to 4,893 in 2025.",
    takeaway:
      "Long-term crashes are well below 2007 levels, but post-2021 mobility recovery has stabilized annual crashes around 4,769–4,974.",
    metrics: [
      { label: "2007 Peak", value: "8,426" },
      { label: "2021 Low", value: "3,213" },
      { label: "2025 Total", value: "4,893" }
    ]
  },
  {
    id: 15,
    category: "crash_trend",
    dataset: "Annual Crash Trend (2007–2025)",
    module: "crash_trend.py",
    title: "Year-on-Year Crash Change (%)",
    chartType: "Bar Chart",
    image: "outputs/graphs/15_bar_yoy_crash_change.png",
    whatItShows:
      "Shows the percentage increase or decrease in total crashes compared to the preceding year from 2008 to 2025.",
    findings:
      "The largest surge occurred in 2016 (+55.47%), followed by a -32.53% correction in 2017. Pandemic restrictions drove -30.97% in 2020, while 2022 (+18.95%) and 2023 (+30.14%) saw sharp rebounds.",
    takeaway:
      "Recent years have stabilized: 2024 saw a -4.12% decline and 2025 recorded a modest +2.60% uptick.",
    metrics: [
      { label: "Max Surge", value: "+55.47% (2016)" },
      { label: "2020 Drop", value: "-30.97%" },
      { label: "2025 YoY", value: "+2.60%" }
    ]
  },
  {
    id: 16,
    category: "crash_trend",
    dataset: "Annual Crash Trend (2007–2025)",
    module: "crash_trend.py",
    title: "Crash Prediction 2026–2027 (Linear Regression)",
    chartType: "Regression Forecast",
    image: "outputs/graphs/16_regression_crash_prediction.png",
    whatItShows:
      "Fits a baseline Ordinary Least Squares linear regression on the 5 post-COVID observations (2021–2025) to project 2026 and 2027 crash totals.",
    findings:
      "Driven by the upward slope from 3,213 (2021) to 4,893 (2025), the baseline model projects 5,626 crashes in 2026 and 6,057 crashes in 2027.",
    takeaway:
      "Because it is trained on only 5 annual points (2021–2025), this forecast is indicative only—capturing the post-pandemic rebound trajectory rather than a causal guarantee.",
    metrics: [
      { label: "Train Window", value: "2021–2025 (5 pts)" },
      { label: "2026 Forecast", value: "5,626" },
      { label: "2027 Forecast", value: "6,057" }
    ]
  },
  {
    id: 17,
    category: "violations",
    dataset: "Traffic Violations (2011–2025)",
    module: "violations.py",
    title: "Yearly Traffic Violations Trend",
    chartType: "Line Chart",
    image: "outputs/graphs/17_line_yearly_violations.png",
    whatItShows:
      "Tracks total traffic violation cases booked annually across M.V. Act, K.P. Act, Towing, K.T.C. Act, and Automation systems from 2011 to 2025.",
    findings:
      "Total cases climbed from 3.48M in 2011 to a peak of 10.47M in 2022, then moderated to 9.00M (2023), 8.29M (2024), and 6.99M (2025).",
    takeaway:
      "Automated camera enforcement scaled rapidly (reaching 9.62M automation cases in 2022), while manual towing dropped to zero from 2023 onward.",
    metrics: [
      { label: "2011 Cases", value: "3.48M" },
      { label: "2022 Peak", value: "10.47M" },
      { label: "2025 Cases", value: "6.99M" }
    ]
  },
  {
    id: 18,
    category: "violations",
    dataset: "Traffic Violations (2011–2025)",
    module: "violations.py",
    title: "Yearly Fine Collection (2011–2025)",
    chartType: "Bar Chart",
    image: "outputs/graphs/18_bar_fine_collection.png",
    whatItShows:
      "Displays total annual traffic fine revenue collected (in INR) from 2011 through 2025.",
    findings:
      "Collections expanded over 5× from ₹50.57 Cr in 2011 to ₹258.17 Cr in 2025, with notable jumps in 2021 (₹140.33 Cr), 2023 (₹185.15 Cr), and 2025 (₹258.17 Cr).",
    takeaway:
      "Automation fines surged from ₹1.63 Cr–₹3.63 Cr pre-2021 to ₹91.24 Cr in 2023 and ₹81.96 Cr in 2025, transforming enforcement revenue.",
    metrics: [
      { label: "2011 Revenue", value: "₹50.57 Cr" },
      { label: "2023 Revenue", value: "₹185.15 Cr" },
      { label: "2025 Revenue", value: "₹258.17 Cr" }
    ]
  },
  {
    id: 19,
    category: "violations",
    dataset: "Traffic Violations (2011–2025)",
    module: "violations.py",
    title: "Violation Cases vs Fine Collection",
    chartType: "Scatter Plot",
    image: "outputs/graphs/19_scatter_cases_vs_fines.png",
    whatItShows:
      "Maps annual Total Cases Booked against Total Fine Collected across 2011–2025 to examine enforcement yield.",
    findings:
      "While 2022 had the highest case count (10.47M) with ₹179.77 Cr collected, 2025 achieved the highest revenue (₹258.17 Cr) from 6.99M cases.",
    takeaway:
      "Higher fine slabs and targeted automated enforcement mean revenue per booked case has risen substantially compared to the 2011–2018 era.",
    metrics: [
      { label: "2022", value: "10.47M / ₹179.77 Cr" },
      { label: "2025", value: "6.99M / ₹258.17 Cr" },
      { label: "Years", value: "2011–2025 (15)" }
    ]
  }
];

const AREA_DATA = [
  { name: "Koramangala", congestion: 93.99, volumeZ: "+1.63", speedZ: "-1.49", congestionZ: "+1.22", rank: "#1 Most Congested" },
  { name: "M.G. Road", congestion: 90.58, volumeZ: "+0.98", speedZ: "-0.96", congestionZ: "+0.97", rank: "#2 Most Congested" },
  { name: "Indiranagar", congestion: 87.64, volumeZ: "+0.62", speedZ: "-0.56", congestionZ: "+0.77", rank: "#3 Most Congested" },
  { name: "Hebbal", congestion: 80.09, volumeZ: "-0.06", speedZ: "-0.01", congestionZ: "+0.23", rank: "#4 Moderate-High" },
  { name: "Jayanagar", congestion: 77.00, volumeZ: "-0.28", speedZ: "-0.14", congestionZ: "+0.01", rank: "#5 Moderate" },
  { name: "Whitefield", congestion: 69.05, volumeZ: "-0.67", speedZ: "+0.71", congestionZ: "-0.56", rank: "#6 Below Average" },
  { name: "Yeshwanthpur", congestion: 62.37, volumeZ: "-0.95", speedZ: "+1.19", congestionZ: "-1.03", rank: "#7 Low Congestion" },
  { name: "Electronic City", congestion: 54.45, volumeZ: "-1.26", speedZ: "+1.26", congestionZ: "-1.60", rank: "#8 Least Congested" }
];

const state = {
  category: "all",
  query: "",
  activeIndex: 0,
  selectedArea: "Koramangala",
  viewMode: "detailed",
  menuView: "overview",
  spotlightId: null,
  filtered: [...GRAPHS]
};

const graphListEl = document.getElementById("graphList");
const resultsCountEl = document.getElementById("resultsCount");
const searchInputEl = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");
const themeToggleBtn = document.getElementById("themeToggle");
const areaPillsEl = document.getElementById("areaPills");
const areaDetailGridEl = document.getElementById("areaDetailGrid");
const viewDetailedBtn = document.getElementById("viewDetailedBtn");
const viewGridBtn = document.getElementById("viewGridBtn");
const backToTopBtn = document.getElementById("backToTop");

const sidebarEl = document.getElementById("sidebar");
const menuToggleBtn = document.getElementById("menuToggle");
const graphMenuListEl = document.getElementById("graphMenuList");
const overviewSectionEl = document.getElementById("overviewSection");
const graphsSectionEl = document.getElementById("graphsSection");
const methodologySectionEl = document.getElementById("methodologySection");
const spotlightBarEl = document.getElementById("spotlightBar");
const spotlightLabelEl = document.getElementById("spotlightLabel");
const spotPrevBtn = document.getElementById("spotPrevBtn");
const spotNextBtn = document.getElementById("spotNextBtn");
const spotAllBtn = document.getElementById("spotAllBtn");
const controlsBarEl = document.getElementById("controlsBar");
const resultsMetaEl = document.getElementById("resultsMeta");
const browseAllTopBtn = document.getElementById("browseAllTopBtn");

const modalEl = document.getElementById("lightboxModal");
const modalImgEl = document.getElementById("modalImg");
const modalNumEl = document.getElementById("modalNum");
const modalTagEl = document.getElementById("modalTag");
const modalTitleEl = document.getElementById("modalTitle");
const modalWhatEl = document.getElementById("modalWhat");
const modalFindingsEl = document.getElementById("modalFindings");
const modalTakeawayEl = document.getElementById("modalTakeaway");
const modalMetricsEl = document.getElementById("modalMetrics");
const modalCloseBtn = document.getElementById("modalClose");
const modalPrevBtn = document.getElementById("modalPrev");
const modalNextBtn = document.getElementById("modalNext");

function filterGraphs() {
  const q = state.query.trim().toLowerCase();
  state.filtered = GRAPHS.filter((g) => {
    const matchesCat = state.category === "all" || g.category === state.category;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [
      g.title,
      g.dataset,
      g.module,
      g.chartType,
      g.whatItShows,
      g.findings,
      g.takeaway,
      ...g.metrics.map((m) => `${m.label} ${m.value}`)
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
  renderGraphs();
}

function renderGraphs() {
  resultsCountEl.textContent = `Showing ${state.filtered.length} of ${GRAPHS.length} graphs`;

  if (state.filtered.length === 0) {
    graphListEl.innerHTML = `
      <div class="empty-state">
        <h3>No matching graphs found</h3>
        <p>Try clearing your search or switching back to "All Graphs (19)".</p>
      </div>
    `;
    return;
  }

  graphListEl.innerHTML = state.filtered
    .map(
      (g, idx) => `
      <article class="graph-card" id="graph-${g.id}">
        <div class="graph-media" data-idx="${idx}" title="Click to enlarge graph and inspect details">
          <img src="${g.image}" alt="Graph ${g.id}: ${g.title}" loading="lazy" />
          <span class="zoom-hint">Click to zoom</span>
        </div>
        <div class="graph-info">
          <div class="graph-header">
            <span class="graph-num">Graph ${String(g.id).padStart(2, "0")}</span>
            <span class="graph-tag">${g.chartType}</span>
            <span class="graph-tag">${g.dataset}</span>
          </div>
          <h3 class="graph-title">${g.title}</h3>

          <div class="info-block hide-compact">
            <h4>What This Graph Shows</h4>
            <p>${g.whatItShows}</p>
          </div>

          <div class="info-block">
            <h4>Key Findings</h4>
            <p>${g.findings}</p>
          </div>

          <div class="info-block hide-compact">
            <h4>Takeaway</h4>
            <p>${g.takeaway}</p>
          </div>

          <div class="metrics-row">
            ${g.metrics
              .map(
                (m) => `
              <div class="metric-pill">
                <span>${m.label}:</span> <strong>${m.value}</strong>
              </div>`
              )
              .join("")}
          </div>

          <div class="graph-footer">
            <span>Module: <code>analysis/${g.module}</code></span>
            <button class="btn-ghost inspect-btn" data-idx="${idx}" type="button">Inspect Full View</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".graph-media, .inspect-btn").forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.idx);
      openModal(idx);
    });
  });
}

function openModal(idx) {
  state.activeIndex = idx;
  const g = state.filtered[idx];
  if (!g) return;

  modalImgEl.src = g.image;
  modalImgEl.alt = `Graph ${g.id}: ${g.title}`;
  modalNumEl.textContent = `Graph ${String(g.id).padStart(2, "0")} · ${g.chartType}`;
  modalTagEl.textContent = g.dataset;
  modalTitleEl.textContent = g.title;
  modalWhatEl.textContent = g.whatItShows;
  modalFindingsEl.textContent = g.findings;
  modalTakeawayEl.textContent = g.takeaway;
  modalMetricsEl.innerHTML = g.metrics
    .map(
      (m) => `<div class="metric-pill"><span>${m.label}:</span> <strong>${m.value}</strong></div>`
    )
    .join("");

  modalPrevBtn.disabled = idx <= 0;
  modalNextBtn.disabled = idx >= state.filtered.length - 1;
  modalEl.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalEl.classList.remove("open");
  document.body.style.overflow = "";
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    function renderAreaExplorer() {
  areaPillsEl.innerHTML = AREA_DATA.map(
    (a) =>
      `<button class="area-pill ${a.name === state.selectedArea ? "active" : ""}" data-area="${a.name}" type="button">${a.name}</button>`
  ).join("");

  const area = AREA_DATA.find((a) => a.name === state.selectedArea) || AREA_DATA[0];
  areaDetailGridEl.innerHTML = `
    <div class="area-stat">
      <div class="area-stat-label">Avg Congestion</div>
      <div class="area-stat-val">${area.congestion.toFixed(2)}%</div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${area.congestion}%"></div>
      </div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Traffic Volume Z-Score</div>
      <div class="area-stat-val">${area.volumeZ}</div>
      <div class="kpi-sub">${area.rank}</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Average Speed Z-Score</div>
      <div class="area-stat-val">${area.speedZ}</div>
      <div class="kpi-sub">Relative to 8-area mean</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Congestion Z-Score</div>
      <div class="area-stat-val">${area.congestionZ}</div>
      <div class="kpi-sub">Standardised stress index</div>
    </div>
  `;

  areaPillsEl.querySelectorAll(".area-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedArea = btn.dataset.area;
      renderAreaExplorer();
    });
  });
}

viewDetailedBtn.addEventListener("click", () => {
  state.viewMode = "detailed";
  viewDetailedBtn.classList.add("active");
  viewGridBtn.classList.remove("active");
  graphListEl.classList.remove("grid-mode");
});

viewGridBtn.addEventListener("click", () => {
  state.viewMode = "grid";
  viewGridBtn.classList.add("active");
  viewDetailedBtn.classList.remove("active");
  graphListEl.classList.add("grid-mode");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 420) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function buildGraphMenu() {
  graphMenuListEl.innerHTML = GRAPHS.map(
    (g) => `
      <li>
        <button class="menu-item" data-view="graph:${g.id}" type="button" title="${g.title}">
          <span class="menu-item-num">${String(g.id).padStart(2, "0")}</span>
          <span class="menu-item-label">${g.title}</span>
        </button>
      </li>
    `
  ).join("");
}

const edaMainMenuListEl = document.getElementById("edaMainMenuList");
const edaSubMenuSectionEl = document.getElementById("edaSubMenuSection");
const edaSubMenuListEl = document.getElementById("edaSubMenuList");
const subMenuTitleEl = document.getElementById("subMenuTitle");
const subMenuSubEl = document.getElementById("subMenuSub");
const backToMainMenuBtn = document.getElementById("backToMainMenuBtn");
const inspectionSectionEl = document.getElementById("inspectionSection");

const EDA_DATASETS = {
  main_traffic: {
    key: "1",
    title: "Dataset 1 — Primary Traffic | Banglore_traffic_Dataset.csv",
    subtitle: "2022–2024 · 11 analyses [Graphs 1–11]",
    shape: "8,936 rows × 16 columns",
    notes: "0 missing values; 24 upper-tail Traffic Volume outliers (> 66,026.75) flagged, not removed.",
    columns: [
      "Date", "Area Name", "Road/Intersection Name", "Traffic Volume", "Average Speed",
      "Travel Time Index", "Congestion Level", "Road Capacity Utilization", "Incident Reports",
      "Environmental Impact", "Public Transport Usage", "Traffic Signal Compliance",
      "Parking Usage", "Pedestrian and Cyclist Count", "Weather Conditions", "Roadwork and Construction Activity"
    ],
    items: [
      { key: "A", label: "Data Inspection & Preprocessing (shape, dtypes, missing, duplicates)", type: "inspect" },
      { key: "B", label: "Outlier Detection — IQR + Boxplot", graphId: 3 },
      { key: "C", label: "Univariate — Traffic Volume Histogram", graphId: 1 },
      { key: "D", label: "Univariate — Congestion Level Histogram", graphId: 2 },
      { key: "E", label: "Area-wise Average Congestion — Bar Chart", graphId: 4 },
      { key: "F", label: "Top 8 Roads by Traffic Volume — Bar Chart", graphId: 5 },
      { key: "G", label: "Monthly Congestion Trend — Line Chart", graphId: 6 },
      { key: "H", label: "Traffic Volume vs Congestion — Scatter Plot", graphId: 7 },
      { key: "I", label: "Correlation Heatmap", graphId: 8 },
      { key: "J", label: "Weather-wise Congestion — Bar Chart", graphId: 9 },
      { key: "K", label: "Roadwork vs Congestion — Bar Chart", graphId: 10 },
      { key: "L", label: "Area-wise Multivariate Heatmap (Standardised)", graphId: 11 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 1–11)", type: "all_cat" }
    ]
  },
  station_crashes: {
    key: "2",
    title: "Dataset 2 — Station-wise Crashes | btp_2025_station_wise.csv",
    subtitle: "BTP 2025 · 2 analyses [Graphs 12–13]",
    shape: "68 rows × 6 columns",
    notes: "Covers 68 Bengaluru Traffic Police jurisdictions across 4 zones (North, West, South, East).",
    columns: ["Zone", "Sub-division", "Station", "2025-Non Fatal", "2025-Fatal crashes", "2025-Total crashes"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Zone-wise Fatal vs Non-Fatal — Stacked Bar", graphId: 12 },
      { key: "C", label: "Top 10 Police Stations by Crashes — Bar Chart", graphId: 13 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 12–13)", type: "all_cat" }
    ]
  },
  crash_trend: {
    key: "3",
    title: "Dataset 3 — Annual Crash Trend | a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv",
    subtitle: "2007–2025 + Regression · 3 analyses [Graphs 14–16]",
    shape: "19 rows × 5 columns",
    notes: "Annual totals from 2007 to 2025; baseline linear regression trained on 2021–2025 (5 observations).",
    columns: ["Year", "Fatal Road Accidents", "Killed", "Non-Fatal Road Accidents", "Total"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Annual Crash & Fatality Trend — Line Chart", graphId: 14 },
      { key: "C", label: "Year-on-Year Crash Change — Bar Chart", graphId: 15 },
      { key: "D", label: "Crash Prediction 2026–2027 — Regression", graphId: 16 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 14–16)", type: "all_cat" }
    ]
  },
  violations: {
    key: "4",
    title: "Dataset 4 — Traffic Violations | 169b0ea2-4092-4d78-b450-ae39ad2d8197.csv",
    subtitle: "2011–2025 · 3 analyses [Graphs 17–19]",
    shape: "15 rows × 13 columns",
    notes: "K.T.C Act blank fields are preserved as NaN and are NOT imputed with 0.",
    columns: [
      "YEAR", "M.V.Act Cases", "M.V.Act Fine", "K.P.Act Cases", "K.P.Act Fine",
      "Towing Cases", "Towing Charges", "K.T.C Act Cases", "K.T.C Act Fine",
      "Automation cases", "Automation Fine", "Total Cases Booked", "Total Fine Collected"
    ],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head, missing values)", type: "inspect" },
      { key: "B", label: "Yearly Traffic Violations Trend — Line Chart", graphId: 17 },
      { key: "C", label: "Yearly Fine Collection — Bar Chart", graphId: 18 },
      { key: "D", label: "Violation Cases vs Fine Collection — Scatter", graphId: 19 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 17–19)", type: "all_cat" }
    ]
  }
};

function renderMainMenu() {
  edaMainMenuListEl.innerHTML = `
    <button class="eda-option" data-main="main_traffic" type="button">
      <span class="eda-option-left">
        <span class="keycap">1</span>
        <span class="eda-option-title">Primary Traffic Dataset (2022–2024) — 11 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–11]</span>
    </button>
    <button class="eda-option" data-main="station_crashes" type="button">
      <span class="eda-option-left">
        <span class="keycap">2</span>
        <span class="eda-option-title">Station-wise Crashes — BTP 2025 — 2 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 12–13]</span>
    </button>
    <button class="eda-option" data-main="crash_trend" type="button">
      <span class="eda-option-left">
        <span class="keycap">3</span>
        <span class="eda-option-title">Annual Crash Trend (2007–2025) + Regression — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 14–16]</span>
    </button>
    <button class="eda-option" data-main="violations" type="button">
      <span class="eda-option-left">
        <span class="keycap">4</span>
        <span class="eda-option-title">Traffic Violations — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 17–19]</span>
    </button>
    <button class="eda-option" data-main="all" type="button">
      <span class="eda-option-left">
        <span class="keycap">0</span>
        <span class="eda-option-title">Show ALL datasets — full analysis</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–19]</span>
    </button>
  `;

  edaMainMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.main;
      if (target === "all") {
        setMenuView("all");
      } else {
        setMenuView(`category:${target}`);
      }
    });
  });
}

function renderSubMenu(catKey, activeSubKey = "0") {
  const ds = EDA_DATASETS[catKey];
  if (!ds) return;
  subMenuTitleEl.textContent = ds.title;
  subMenuSubEl.textContent = `${ds.subtitle} · Click an option or press [${ds.items.map((i) => i.key).join(", ")}]`;

  edaSubMenuListEl.innerHTML = ds.items
    .map((item) => {
      const meta = item.graphId ? `[Graph ${String(item.graphId).padStart(2, " ")}]` : "";
      const isActive = item.key === activeSubKey;
      return `
        <button class="eda-option ${isActive ? "active" : ""}" data-subkey="${item.key}" type="button">
          <span class="eda-option-left">
            <span class="keycap">${item.key}</span>
            <span class="eda-option-title">${item.label}</span>
          </span>
          <span class="eda-option-meta">${meta}</span>
        </button>
      `;
    })
    .join("");

  edaSubMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => handleSubMenuChoice(catKey, btn.dataset.subkey));
  });
}

function handleSubMenuChoice(catKey, key) {
  const ds = EDA_DATASETS[catKey];
  const item = ds.items.find((i) => i.key === key);
  if (!item) return;

  renderSubMenu(catKey, key);
  inspectionSectionEl.classList.add("hidden-section");

  if (item.type === "inspect") {
    graphsSectionEl.classList.add("hidden-section");
    inspectionSectionEl.classList.remove("hidden-section");
    inspectionSectionEl.innerHTML = `
      <div class="eda-menu-head">
        <div>
          <h3>Data Inspection — ${ds.title}</h3>
          <p class="eda-menu-sub">Verified dataset dimensions and schema</p>
        </div>
      </div>
      <div class="inspection-grid">
        <div class="area-stat">
          <div class="area-stat-label">Dataset Shape</div>
          <div class="area-stat-val">${ds.shape}</div>
        </div>
        <div class="area-stat" style="grid-column: span 2;">
          <div class="area-stat-label">Preprocessing Note</div>
          <p style="font-size:0.9rem;color:var(--text-secondary);">${ds.notes}</p>
        </div>
      </div>
      <div>
        <div class="area-stat-label">Columns (${ds.columns.length})</div>
        <div class="col-pills">
          ${ds.columns.map((c) => `<span class="col-pill">${c}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (item.type === "all_cat") {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.remove("hidden-section");
    state.category = catKey;
    state.spotlightId = null;
    filterGraphs();
  } else if (item.graphId) {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === item.graphId);
    renderGraphs();
  }
}

function setMenuView(view) {
  state.menuView = view;
  document.querySelectorAll(".menu-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  sidebarEl.classList.remove("open");

  overviewSectionEl.classList.add("hidden-section");
  edaSubMenuSectionEl.classList.add("hidden-section");
  inspectionSectionEl.classList.add("hidden-section");
  graphsSectionEl.classList.add("hidden-section");
  methodologySectionEl.classList.add("hidden-section");
  spotlightBarEl.classList.add("hidden-section");
  controlsBarEl.classList.remove("hidden-section");
  resultsMetaEl.classList.remove("hidden-section");

  if (view === "overview") {
    overviewSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
  } else if (view === "all") {
    graphsSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
    filterGraphs();
  } else if (view === "methodology") {
    methodologySectionEl.classList.remove("hidden-section");
  } else if (view.startsWith("category:")) {
    const cat = view.split(":")[1];
    state.category = cat;
    state.spotlightId = null;
    edaSubMenuSectionEl.classList.remove("hidden-section");
    handleSubMenuChoice(cat, "0");
  } else if (view.startsWith("graph:")) {
    const id = Number(view.split(":")[1]);
    state.spotlightId = id;
    graphsSectionEl.classList.remove("hidden-section");
    spotlightBarEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === id);
    const current = state.filtered[0];
    spotlightLabelEl.textContent = `Graph ${String(id).padStart(2, "0")} of ${GRAPHS.length} · ${current ? current.dataset : ""}`;
    spotPrevBtn.disabled = id <= 1;
    spotNextBtn.disabled = id >= GRAPHS.length;
    renderGraphs();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

backToMainMenuBtn.addEventListener("click", () => {
  setMenuView("overview");
});

document.addEventListener("keydown", (e) => {
  if (modalEl.classList.contains("open")) return;
  if (document.activeElement === searchInputEl) return;

  const k = e.key.toUpperCase();
  if (state.menuView === "overview") {
    if (k === "1") setMenuView("category:main_traffic");
    else if (k === "2") setMenuView("category:station_crashes");
    else if (k === "3") setMenuView("category:crash_trend");
    else if (k === "4") setMenuView("category:violations");
    else if (k === "0") setMenuView("all");
  } else if (state.menuView.startsWith("category:")) {
    if (e.key === "Escape") {
      setMenuView("overview");
      return;
    }
    const cat = state.menuView.split(":")[1];
    handleSubMenuChoice(cat, k);
  }
});

renderMainMenu();

function syncCategoryTabs(cat) {
  tabButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.category === cat);
  });
}

buildGraphMenu();

document.addEventListener("click", (e) => {
  const menuBtn = e.target.closest(".menu-item");
  if (menuBtn && menuBtn.dataset.view) {
    setMenuView(menuBtn.dataset.view);
  }
});

menuToggleBtn.addEventListener("click", () => {
  sidebarEl.classList.toggle("open");
});

browseAllTopBtn.addEventListener("click", () => {
  setMenuView("all");
});

spotPrevBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId > 1) {
    setMenuView(`graph:${state.spotlightId - 1}`);
  }
});

spotNextBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId < GRAPHS.length) {
    setMenuView(`graph:${state.spotlightId + 1}`);
  }
});

spotAllBtn.addEventListener("click", () => {
  setMenuView("all");
});

renderAreaExplorer();
setMenuView("overview");
  });
});

searchInputEl.addEventListener("input", (e) => {
  state.query = e.target.value;
  function renderAreaExplorer() {
  areaPillsEl.innerHTML = AREA_DATA.map(
    (a) =>
      `<button class="area-pill ${a.name === state.selectedArea ? "active" : ""}" data-area="${a.name}" type="button">${a.name}</button>`
  ).join("");

  const area = AREA_DATA.find((a) => a.name === state.selectedArea) || AREA_DATA[0];
  areaDetailGridEl.innerHTML = `
    <div class="area-stat">
      <div class="area-stat-label">Avg Congestion</div>
      <div class="area-stat-val">${area.congestion.toFixed(2)}%</div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${area.congestion}%"></div>
      </div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Traffic Volume Z-Score</div>
      <div class="area-stat-val">${area.volumeZ}</div>
      <div class="kpi-sub">${area.rank}</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Average Speed Z-Score</div>
      <div class="area-stat-val">${area.speedZ}</div>
      <div class="kpi-sub">Relative to 8-area mean</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Congestion Z-Score</div>
      <div class="area-stat-val">${area.congestionZ}</div>
      <div class="kpi-sub">Standardised stress index</div>
    </div>
  `;

  areaPillsEl.querySelectorAll(".area-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedArea = btn.dataset.area;
      renderAreaExplorer();
    });
  });
}

viewDetailedBtn.addEventListener("click", () => {
  state.viewMode = "detailed";
  viewDetailedBtn.classList.add("active");
  viewGridBtn.classList.remove("active");
  graphListEl.classList.remove("grid-mode");
});

viewGridBtn.addEventListener("click", () => {
  state.viewMode = "grid";
  viewGridBtn.classList.add("active");
  viewDetailedBtn.classList.remove("active");
  graphListEl.classList.add("grid-mode");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 420) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function buildGraphMenu() {
  graphMenuListEl.innerHTML = GRAPHS.map(
    (g) => `
      <li>
        <button class="menu-item" data-view="graph:${g.id}" type="button" title="${g.title}">
          <span class="menu-item-num">${String(g.id).padStart(2, "0")}</span>
          <span class="menu-item-label">${g.title}</span>
        </button>
      </li>
    `
  ).join("");
}

const edaMainMenuListEl = document.getElementById("edaMainMenuList");
const edaSubMenuSectionEl = document.getElementById("edaSubMenuSection");
const edaSubMenuListEl = document.getElementById("edaSubMenuList");
const subMenuTitleEl = document.getElementById("subMenuTitle");
const subMenuSubEl = document.getElementById("subMenuSub");
const backToMainMenuBtn = document.getElementById("backToMainMenuBtn");
const inspectionSectionEl = document.getElementById("inspectionSection");

const EDA_DATASETS = {
  main_traffic: {
    key: "1",
    title: "Dataset 1 — Primary Traffic | Banglore_traffic_Dataset.csv",
    subtitle: "2022–2024 · 11 analyses [Graphs 1–11]",
    shape: "8,936 rows × 16 columns",
    notes: "0 missing values; 24 upper-tail Traffic Volume outliers (> 66,026.75) flagged, not removed.",
    columns: [
      "Date", "Area Name", "Road/Intersection Name", "Traffic Volume", "Average Speed",
      "Travel Time Index", "Congestion Level", "Road Capacity Utilization", "Incident Reports",
      "Environmental Impact", "Public Transport Usage", "Traffic Signal Compliance",
      "Parking Usage", "Pedestrian and Cyclist Count", "Weather Conditions", "Roadwork and Construction Activity"
    ],
    items: [
      { key: "A", label: "Data Inspection & Preprocessing (shape, dtypes, missing, duplicates)", type: "inspect" },
      { key: "B", label: "Outlier Detection — IQR + Boxplot", graphId: 3 },
      { key: "C", label: "Univariate — Traffic Volume Histogram", graphId: 1 },
      { key: "D", label: "Univariate — Congestion Level Histogram", graphId: 2 },
      { key: "E", label: "Area-wise Average Congestion — Bar Chart", graphId: 4 },
      { key: "F", label: "Top 8 Roads by Traffic Volume — Bar Chart", graphId: 5 },
      { key: "G", label: "Monthly Congestion Trend — Line Chart", graphId: 6 },
      { key: "H", label: "Traffic Volume vs Congestion — Scatter Plot", graphId: 7 },
      { key: "I", label: "Correlation Heatmap", graphId: 8 },
      { key: "J", label: "Weather-wise Congestion — Bar Chart", graphId: 9 },
      { key: "K", label: "Roadwork vs Congestion — Bar Chart", graphId: 10 },
      { key: "L", label: "Area-wise Multivariate Heatmap (Standardised)", graphId: 11 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 1–11)", type: "all_cat" }
    ]
  },
  station_crashes: {
    key: "2",
    title: "Dataset 2 — Station-wise Crashes | btp_2025_station_wise.csv",
    subtitle: "BTP 2025 · 2 analyses [Graphs 12–13]",
    shape: "68 rows × 6 columns",
    notes: "Covers 68 Bengaluru Traffic Police jurisdictions across 4 zones (North, West, South, East).",
    columns: ["Zone", "Sub-division", "Station", "2025-Non Fatal", "2025-Fatal crashes", "2025-Total crashes"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Zone-wise Fatal vs Non-Fatal — Stacked Bar", graphId: 12 },
      { key: "C", label: "Top 10 Police Stations by Crashes — Bar Chart", graphId: 13 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 12–13)", type: "all_cat" }
    ]
  },
  crash_trend: {
    key: "3",
    title: "Dataset 3 — Annual Crash Trend | a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv",
    subtitle: "2007–2025 + Regression · 3 analyses [Graphs 14–16]",
    shape: "19 rows × 5 columns",
    notes: "Annual totals from 2007 to 2025; baseline linear regression trained on 2021–2025 (5 observations).",
    columns: ["Year", "Fatal Road Accidents", "Killed", "Non-Fatal Road Accidents", "Total"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Annual Crash & Fatality Trend — Line Chart", graphId: 14 },
      { key: "C", label: "Year-on-Year Crash Change — Bar Chart", graphId: 15 },
      { key: "D", label: "Crash Prediction 2026–2027 — Regression", graphId: 16 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 14–16)", type: "all_cat" }
    ]
  },
  violations: {
    key: "4",
    title: "Dataset 4 — Traffic Violations | 169b0ea2-4092-4d78-b450-ae39ad2d8197.csv",
    subtitle: "2011–2025 · 3 analyses [Graphs 17–19]",
    shape: "15 rows × 13 columns",
    notes: "K.T.C Act blank fields are preserved as NaN and are NOT imputed with 0.",
    columns: [
      "YEAR", "M.V.Act Cases", "M.V.Act Fine", "K.P.Act Cases", "K.P.Act Fine",
      "Towing Cases", "Towing Charges", "K.T.C Act Cases", "K.T.C Act Fine",
      "Automation cases", "Automation Fine", "Total Cases Booked", "Total Fine Collected"
    ],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head, missing values)", type: "inspect" },
      { key: "B", label: "Yearly Traffic Violations Trend — Line Chart", graphId: 17 },
      { key: "C", label: "Yearly Fine Collection — Bar Chart", graphId: 18 },
      { key: "D", label: "Violation Cases vs Fine Collection — Scatter", graphId: 19 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 17–19)", type: "all_cat" }
    ]
  }
};

function renderMainMenu() {
  edaMainMenuListEl.innerHTML = `
    <button class="eda-option" data-main="main_traffic" type="button">
      <span class="eda-option-left">
        <span class="keycap">1</span>
        <span class="eda-option-title">Primary Traffic Dataset (2022–2024) — 11 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–11]</span>
    </button>
    <button class="eda-option" data-main="station_crashes" type="button">
      <span class="eda-option-left">
        <span class="keycap">2</span>
        <span class="eda-option-title">Station-wise Crashes — BTP 2025 — 2 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 12–13]</span>
    </button>
    <button class="eda-option" data-main="crash_trend" type="button">
      <span class="eda-option-left">
        <span class="keycap">3</span>
        <span class="eda-option-title">Annual Crash Trend (2007–2025) + Regression — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 14–16]</span>
    </button>
    <button class="eda-option" data-main="violations" type="button">
      <span class="eda-option-left">
        <span class="keycap">4</span>
        <span class="eda-option-title">Traffic Violations — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 17–19]</span>
    </button>
    <button class="eda-option" data-main="all" type="button">
      <span class="eda-option-left">
        <span class="keycap">0</span>
        <span class="eda-option-title">Show ALL datasets — full analysis</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–19]</span>
    </button>
  `;

  edaMainMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.main;
      if (target === "all") {
        setMenuView("all");
      } else {
        setMenuView(`category:${target}`);
      }
    });
  });
}

function renderSubMenu(catKey, activeSubKey = "0") {
  const ds = EDA_DATASETS[catKey];
  if (!ds) return;
  subMenuTitleEl.textContent = ds.title;
  subMenuSubEl.textContent = `${ds.subtitle} · Click an option or press [${ds.items.map((i) => i.key).join(", ")}]`;

  edaSubMenuListEl.innerHTML = ds.items
    .map((item) => {
      const meta = item.graphId ? `[Graph ${String(item.graphId).padStart(2, " ")}]` : "";
      const isActive = item.key === activeSubKey;
      return `
        <button class="eda-option ${isActive ? "active" : ""}" data-subkey="${item.key}" type="button">
          <span class="eda-option-left">
            <span class="keycap">${item.key}</span>
            <span class="eda-option-title">${item.label}</span>
          </span>
          <span class="eda-option-meta">${meta}</span>
        </button>
      `;
    })
    .join("");

  edaSubMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => handleSubMenuChoice(catKey, btn.dataset.subkey));
  });
}

function handleSubMenuChoice(catKey, key) {
  const ds = EDA_DATASETS[catKey];
  const item = ds.items.find((i) => i.key === key);
  if (!item) return;

  renderSubMenu(catKey, key);
  inspectionSectionEl.classList.add("hidden-section");

  if (item.type === "inspect") {
    graphsSectionEl.classList.add("hidden-section");
    inspectionSectionEl.classList.remove("hidden-section");
    inspectionSectionEl.innerHTML = `
      <div class="eda-menu-head">
        <div>
          <h3>Data Inspection — ${ds.title}</h3>
          <p class="eda-menu-sub">Verified dataset dimensions and schema</p>
        </div>
      </div>
      <div class="inspection-grid">
        <div class="area-stat">
          <div class="area-stat-label">Dataset Shape</div>
          <div class="area-stat-val">${ds.shape}</div>
        </div>
        <div class="area-stat" style="grid-column: span 2;">
          <div class="area-stat-label">Preprocessing Note</div>
          <p style="font-size:0.9rem;color:var(--text-secondary);">${ds.notes}</p>
        </div>
      </div>
      <div>
        <div class="area-stat-label">Columns (${ds.columns.length})</div>
        <div class="col-pills">
          ${ds.columns.map((c) => `<span class="col-pill">${c}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (item.type === "all_cat") {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.remove("hidden-section");
    state.category = catKey;
    state.spotlightId = null;
    filterGraphs();
  } else if (item.graphId) {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === item.graphId);
    renderGraphs();
  }
}

function setMenuView(view) {
  state.menuView = view;
  document.querySelectorAll(".menu-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  sidebarEl.classList.remove("open");

  overviewSectionEl.classList.add("hidden-section");
  edaSubMenuSectionEl.classList.add("hidden-section");
  inspectionSectionEl.classList.add("hidden-section");
  graphsSectionEl.classList.add("hidden-section");
  methodologySectionEl.classList.add("hidden-section");
  spotlightBarEl.classList.add("hidden-section");
  controlsBarEl.classList.remove("hidden-section");
  resultsMetaEl.classList.remove("hidden-section");

  if (view === "overview") {
    overviewSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
  } else if (view === "all") {
    graphsSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
    filterGraphs();
  } else if (view === "methodology") {
    methodologySectionEl.classList.remove("hidden-section");
  } else if (view.startsWith("category:")) {
    const cat = view.split(":")[1];
    state.category = cat;
    state.spotlightId = null;
    edaSubMenuSectionEl.classList.remove("hidden-section");
    handleSubMenuChoice(cat, "0");
  } else if (view.startsWith("graph:")) {
    const id = Number(view.split(":")[1]);
    state.spotlightId = id;
    graphsSectionEl.classList.remove("hidden-section");
    spotlightBarEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === id);
    const current = state.filtered[0];
    spotlightLabelEl.textContent = `Graph ${String(id).padStart(2, "0")} of ${GRAPHS.length} · ${current ? current.dataset : ""}`;
    spotPrevBtn.disabled = id <= 1;
    spotNextBtn.disabled = id >= GRAPHS.length;
    renderGraphs();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

backToMainMenuBtn.addEventListener("click", () => {
  setMenuView("overview");
});

document.addEventListener("keydown", (e) => {
  if (modalEl.classList.contains("open")) return;
  if (document.activeElement === searchInputEl) return;

  const k = e.key.toUpperCase();
  if (state.menuView === "overview") {
    if (k === "1") setMenuView("category:main_traffic");
    else if (k === "2") setMenuView("category:station_crashes");
    else if (k === "3") setMenuView("category:crash_trend");
    else if (k === "4") setMenuView("category:violations");
    else if (k === "0") setMenuView("all");
  } else if (state.menuView.startsWith("category:")) {
    if (e.key === "Escape") {
      setMenuView("overview");
      return;
    }
    const cat = state.menuView.split(":")[1];
    handleSubMenuChoice(cat, k);
  }
});

renderMainMenu();

function syncCategoryTabs(cat) {
  tabButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.category === cat);
  });
}

buildGraphMenu();

document.addEventListener("click", (e) => {
  const menuBtn = e.target.closest(".menu-item");
  if (menuBtn && menuBtn.dataset.view) {
    setMenuView(menuBtn.dataset.view);
  }
});

menuToggleBtn.addEventListener("click", () => {
  sidebarEl.classList.toggle("open");
});

browseAllTopBtn.addEventListener("click", () => {
  setMenuView("all");
});

spotPrevBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId > 1) {
    setMenuView(`graph:${state.spotlightId - 1}`);
  }
});

spotNextBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId < GRAPHS.length) {
    setMenuView(`graph:${state.spotlightId + 1}`);
  }
});

spotAllBtn.addEventListener("click", () => {
  setMenuView("all");
});

renderAreaExplorer();
setMenuView("overview");
});

modalCloseBtn.addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});

modalPrevBtn.addEventListener("click", () => {
  if (state.activeIndex > 0) openModal(state.activeIndex - 1);
});

modalNextBtn.addEventListener("click", () => {
  if (state.activeIndex < state.filtered.length - 1) openModal(state.activeIndex + 1);
});

document.addEventListener("keydown", (e) => {
  if (!modalEl.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft" && state.activeIndex > 0) openModal(state.activeIndex - 1);
  if (e.key === "ArrowRight" && state.activeIndex < state.filtered.length - 1) {
    openModal(state.activeIndex + 1);
  }
});

themeToggleBtn.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    document.documentElement.removeAttribute("data-theme");
    themeToggleBtn.textContent = "Light Mode";
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    themeToggleBtn.textContent = "Dark Mode";
  }
});

function renderAreaExplorer() {
  areaPillsEl.innerHTML = AREA_DATA.map(
    (a) =>
      `<button class="area-pill ${a.name === state.selectedArea ? "active" : ""}" data-area="${a.name}" type="button">${a.name}</button>`
  ).join("");

  const area = AREA_DATA.find((a) => a.name === state.selectedArea) || AREA_DATA[0];
  areaDetailGridEl.innerHTML = `
    <div class="area-stat">
      <div class="area-stat-label">Avg Congestion</div>
      <div class="area-stat-val">${area.congestion.toFixed(2)}%</div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${area.congestion}%"></div>
      </div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Traffic Volume Z-Score</div>
      <div class="area-stat-val">${area.volumeZ}</div>
      <div class="kpi-sub">${area.rank}</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Average Speed Z-Score</div>
      <div class="area-stat-val">${area.speedZ}</div>
      <div class="kpi-sub">Relative to 8-area mean</div>
    </div>
    <div class="area-stat">
      <div class="area-stat-label">Congestion Z-Score</div>
      <div class="area-stat-val">${area.congestionZ}</div>
      <div class="kpi-sub">Standardised stress index</div>
    </div>
  `;

  areaPillsEl.querySelectorAll(".area-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedArea = btn.dataset.area;
      renderAreaExplorer();
    });
  });
}

viewDetailedBtn.addEventListener("click", () => {
  state.viewMode = "detailed";
  viewDetailedBtn.classList.add("active");
  viewGridBtn.classList.remove("active");
  graphListEl.classList.remove("grid-mode");
});

viewGridBtn.addEventListener("click", () => {
  state.viewMode = "grid";
  viewGridBtn.classList.add("active");
  viewDetailedBtn.classList.remove("active");
  graphListEl.classList.add("grid-mode");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 420) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function buildGraphMenu() {
  graphMenuListEl.innerHTML = GRAPHS.map(
    (g) => `
      <li>
        <button class="menu-item" data-view="graph:${g.id}" type="button" title="${g.title}">
          <span class="menu-item-num">${String(g.id).padStart(2, "0")}</span>
          <span class="menu-item-label">${g.title}</span>
        </button>
      </li>
    `
  ).join("");
}

const edaMainMenuListEl = document.getElementById("edaMainMenuList");
const edaSubMenuSectionEl = document.getElementById("edaSubMenuSection");
const edaSubMenuListEl = document.getElementById("edaSubMenuList");
const subMenuTitleEl = document.getElementById("subMenuTitle");
const subMenuSubEl = document.getElementById("subMenuSub");
const backToMainMenuBtn = document.getElementById("backToMainMenuBtn");
const inspectionSectionEl = document.getElementById("inspectionSection");

const EDA_DATASETS = {
  main_traffic: {
    key: "1",
    title: "Dataset 1 — Primary Traffic | Banglore_traffic_Dataset.csv",
    subtitle: "2022–2024 · 11 analyses [Graphs 1–11]",
    shape: "8,936 rows × 16 columns",
    notes: "0 missing values; 24 upper-tail Traffic Volume outliers (> 66,026.75) flagged, not removed.",
    columns: [
      "Date", "Area Name", "Road/Intersection Name", "Traffic Volume", "Average Speed",
      "Travel Time Index", "Congestion Level", "Road Capacity Utilization", "Incident Reports",
      "Environmental Impact", "Public Transport Usage", "Traffic Signal Compliance",
      "Parking Usage", "Pedestrian and Cyclist Count", "Weather Conditions", "Roadwork and Construction Activity"
    ],
    items: [
      { key: "A", label: "Data Inspection & Preprocessing (shape, dtypes, missing, duplicates)", type: "inspect" },
      { key: "B", label: "Outlier Detection — IQR + Boxplot", graphId: 3 },
      { key: "C", label: "Univariate — Traffic Volume Histogram", graphId: 1 },
      { key: "D", label: "Univariate — Congestion Level Histogram", graphId: 2 },
      { key: "E", label: "Area-wise Average Congestion — Bar Chart", graphId: 4 },
      { key: "F", label: "Top 8 Roads by Traffic Volume — Bar Chart", graphId: 5 },
      { key: "G", label: "Monthly Congestion Trend — Line Chart", graphId: 6 },
      { key: "H", label: "Traffic Volume vs Congestion — Scatter Plot", graphId: 7 },
      { key: "I", label: "Correlation Heatmap", graphId: 8 },
      { key: "J", label: "Weather-wise Congestion — Bar Chart", graphId: 9 },
      { key: "K", label: "Roadwork vs Congestion — Bar Chart", graphId: 10 },
      { key: "L", label: "Area-wise Multivariate Heatmap (Standardised)", graphId: 11 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 1–11)", type: "all_cat" }
    ]
  },
  station_crashes: {
    key: "2",
    title: "Dataset 2 — Station-wise Crashes | btp_2025_station_wise.csv",
    subtitle: "BTP 2025 · 2 analyses [Graphs 12–13]",
    shape: "68 rows × 6 columns",
    notes: "Covers 68 Bengaluru Traffic Police jurisdictions across 4 zones (North, West, South, East).",
    columns: ["Zone", "Sub-division", "Station", "2025-Non Fatal", "2025-Fatal crashes", "2025-Total crashes"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Zone-wise Fatal vs Non-Fatal — Stacked Bar", graphId: 12 },
      { key: "C", label: "Top 10 Police Stations by Crashes — Bar Chart", graphId: 13 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 12–13)", type: "all_cat" }
    ]
  },
  crash_trend: {
    key: "3",
    title: "Dataset 3 — Annual Crash Trend | a583a07c-731b-4e8d-b0cb-d06e76ccc00c.csv",
    subtitle: "2007–2025 + Regression · 3 analyses [Graphs 14–16]",
    shape: "19 rows × 5 columns",
    notes: "Annual totals from 2007 to 2025; baseline linear regression trained on 2021–2025 (5 observations).",
    columns: ["Year", "Fatal Road Accidents", "Killed", "Non-Fatal Road Accidents", "Total"],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head)", type: "inspect" },
      { key: "B", label: "Annual Crash & Fatality Trend — Line Chart", graphId: 14 },
      { key: "C", label: "Year-on-Year Crash Change — Bar Chart", graphId: 15 },
      { key: "D", label: "Crash Prediction 2026–2027 — Regression", graphId: 16 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 14–16)", type: "all_cat" }
    ]
  },
  violations: {
    key: "4",
    title: "Dataset 4 — Traffic Violations | 169b0ea2-4092-4d78-b450-ae39ad2d8197.csv",
    subtitle: "2011–2025 · 3 analyses [Graphs 17–19]",
    shape: "15 rows × 13 columns",
    notes: "K.T.C Act blank fields are preserved as NaN and are NOT imputed with 0.",
    columns: [
      "YEAR", "M.V.Act Cases", "M.V.Act Fine", "K.P.Act Cases", "K.P.Act Fine",
      "Towing Cases", "Towing Charges", "K.T.C Act Cases", "K.T.C Act Fine",
      "Automation cases", "Automation Fine", "Total Cases Booked", "Total Fine Collected"
    ],
    items: [
      { key: "A", label: "Data Inspection (shape, columns, head, missing values)", type: "inspect" },
      { key: "B", label: "Yearly Traffic Violations Trend — Line Chart", graphId: 17 },
      { key: "C", label: "Yearly Fine Collection — Bar Chart", graphId: 18 },
      { key: "D", label: "Violation Cases vs Fine Collection — Scatter", graphId: 19 },
      { key: "0", label: "Run ALL analyses for this dataset (Graphs 17–19)", type: "all_cat" }
    ]
  }
};

function renderMainMenu() {
  edaMainMenuListEl.innerHTML = `
    <button class="eda-option" data-main="main_traffic" type="button">
      <span class="eda-option-left">
        <span class="keycap">1</span>
        <span class="eda-option-title">Primary Traffic Dataset (2022–2024) — 11 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–11]</span>
    </button>
    <button class="eda-option" data-main="station_crashes" type="button">
      <span class="eda-option-left">
        <span class="keycap">2</span>
        <span class="eda-option-title">Station-wise Crashes — BTP 2025 — 2 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 12–13]</span>
    </button>
    <button class="eda-option" data-main="crash_trend" type="button">
      <span class="eda-option-left">
        <span class="keycap">3</span>
        <span class="eda-option-title">Annual Crash Trend (2007–2025) + Regression — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 14–16]</span>
    </button>
    <button class="eda-option" data-main="violations" type="button">
      <span class="eda-option-left">
        <span class="keycap">4</span>
        <span class="eda-option-title">Traffic Violations — 3 analyses</span>
      </span>
      <span class="eda-option-meta">[Graphs 17–19]</span>
    </button>
    <button class="eda-option" data-main="all" type="button">
      <span class="eda-option-left">
        <span class="keycap">0</span>
        <span class="eda-option-title">Show ALL datasets — full analysis</span>
      </span>
      <span class="eda-option-meta">[Graphs 1–19]</span>
    </button>
  `;

  edaMainMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.main;
      if (target === "all") {
        setMenuView("all");
      } else {
        setMenuView(`category:${target}`);
      }
    });
  });
}

function renderSubMenu(catKey, activeSubKey = "0") {
  const ds = EDA_DATASETS[catKey];
  if (!ds) return;
  subMenuTitleEl.textContent = ds.title;
  subMenuSubEl.textContent = `${ds.subtitle} · Click an option or press [${ds.items.map((i) => i.key).join(", ")}]`;

  edaSubMenuListEl.innerHTML = ds.items
    .map((item) => {
      const meta = item.graphId ? `[Graph ${String(item.graphId).padStart(2, " ")}]` : "";
      const isActive = item.key === activeSubKey;
      return `
        <button class="eda-option ${isActive ? "active" : ""}" data-subkey="${item.key}" type="button">
          <span class="eda-option-left">
            <span class="keycap">${item.key}</span>
            <span class="eda-option-title">${item.label}</span>
          </span>
          <span class="eda-option-meta">${meta}</span>
        </button>
      `;
    })
    .join("");

  edaSubMenuListEl.querySelectorAll(".eda-option").forEach((btn) => {
    btn.addEventListener("click", () => handleSubMenuChoice(catKey, btn.dataset.subkey));
  });
}

function handleSubMenuChoice(catKey, key) {
  const ds = EDA_DATASETS[catKey];
  const item = ds.items.find((i) => i.key === key);
  if (!item) return;

  renderSubMenu(catKey, key);
  inspectionSectionEl.classList.add("hidden-section");

  if (item.type === "inspect") {
    graphsSectionEl.classList.add("hidden-section");
    inspectionSectionEl.classList.remove("hidden-section");
    inspectionSectionEl.innerHTML = `
      <div class="eda-menu-head">
        <div>
          <h3>Data Inspection — ${ds.title}</h3>
          <p class="eda-menu-sub">Verified dataset dimensions and schema</p>
        </div>
      </div>
      <div class="inspection-grid">
        <div class="area-stat">
          <div class="area-stat-label">Dataset Shape</div>
          <div class="area-stat-val">${ds.shape}</div>
        </div>
        <div class="area-stat" style="grid-column: span 2;">
          <div class="area-stat-label">Preprocessing Note</div>
          <p style="font-size:0.9rem;color:var(--text-secondary);">${ds.notes}</p>
        </div>
      </div>
      <div>
        <div class="area-stat-label">Columns (${ds.columns.length})</div>
        <div class="col-pills">
          ${ds.columns.map((c) => `<span class="col-pill">${c}</span>`).join("")}
        </div>
      </div>
    `;
  } else if (item.type === "all_cat") {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.remove("hidden-section");
    state.category = catKey;
    state.spotlightId = null;
    filterGraphs();
  } else if (item.graphId) {
    graphsSectionEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === item.graphId);
    renderGraphs();
  }
}

function setMenuView(view) {
  state.menuView = view;
  document.querySelectorAll(".menu-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
  sidebarEl.classList.remove("open");

  overviewSectionEl.classList.add("hidden-section");
  edaSubMenuSectionEl.classList.add("hidden-section");
  inspectionSectionEl.classList.add("hidden-section");
  graphsSectionEl.classList.add("hidden-section");
  methodologySectionEl.classList.add("hidden-section");
  spotlightBarEl.classList.add("hidden-section");
  controlsBarEl.classList.remove("hidden-section");
  resultsMetaEl.classList.remove("hidden-section");

  if (view === "overview") {
    overviewSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
  } else if (view === "all") {
    graphsSectionEl.classList.remove("hidden-section");
    state.category = "all";
    state.spotlightId = null;
    syncCategoryTabs("all");
    filterGraphs();
  } else if (view === "methodology") {
    methodologySectionEl.classList.remove("hidden-section");
  } else if (view.startsWith("category:")) {
    const cat = view.split(":")[1];
    state.category = cat;
    state.spotlightId = null;
    edaSubMenuSectionEl.classList.remove("hidden-section");
    handleSubMenuChoice(cat, "0");
  } else if (view.startsWith("graph:")) {
    const id = Number(view.split(":")[1]);
    state.spotlightId = id;
    graphsSectionEl.classList.remove("hidden-section");
    spotlightBarEl.classList.remove("hidden-section");
    controlsBarEl.classList.add("hidden-section");
    resultsMetaEl.classList.add("hidden-section");
    graphListEl.classList.remove("grid-mode");
    state.filtered = GRAPHS.filter((g) => g.id === id);
    const current = state.filtered[0];
    spotlightLabelEl.textContent = `Graph ${String(id).padStart(2, "0")} of ${GRAPHS.length} · ${current ? current.dataset : ""}`;
    spotPrevBtn.disabled = id <= 1;
    spotNextBtn.disabled = id >= GRAPHS.length;
    renderGraphs();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

backToMainMenuBtn.addEventListener("click", () => {
  setMenuView("overview");
});

document.addEventListener("keydown", (e) => {
  if (modalEl.classList.contains("open")) return;
  if (document.activeElement === searchInputEl) return;

  const k = e.key.toUpperCase();
  if (state.menuView === "overview") {
    if (k === "1") setMenuView("category:main_traffic");
    else if (k === "2") setMenuView("category:station_crashes");
    else if (k === "3") setMenuView("category:crash_trend");
    else if (k === "4") setMenuView("category:violations");
    else if (k === "0") setMenuView("all");
  } else if (state.menuView.startsWith("category:")) {
    if (e.key === "Escape") {
      setMenuView("overview");
      return;
    }
    const cat = state.menuView.split(":")[1];
    handleSubMenuChoice(cat, k);
  }
});

renderMainMenu();

function syncCategoryTabs(cat) {
  tabButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.category === cat);
  });
}

buildGraphMenu();

document.addEventListener("click", (e) => {
  const menuBtn = e.target.closest(".menu-item");
  if (menuBtn && menuBtn.dataset.view) {
    setMenuView(menuBtn.dataset.view);
  }
});

menuToggleBtn.addEventListener("click", () => {
  sidebarEl.classList.toggle("open");
});

browseAllTopBtn.addEventListener("click", () => {
  setMenuView("all");
});

spotPrevBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId > 1) {
    setMenuView(`graph:${state.spotlightId - 1}`);
  }
});

spotNextBtn.addEventListener("click", () => {
  if (state.spotlightId && state.spotlightId < GRAPHS.length) {
    setMenuView(`graph:${state.spotlightId + 1}`);
  }
});

spotAllBtn.addEventListener("click", () => {
  setMenuView("all");
});

renderAreaExplorer();
setMenuView("overview");
