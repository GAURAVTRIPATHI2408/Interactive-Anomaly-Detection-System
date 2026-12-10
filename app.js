let resultRows = [];

const form = document.getElementById("analysisForm");
const message = document.getElementById("message");
const analyzeButton = document.getElementById("analyzeButton");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = document.getElementById("csvFile").files[0];
  const contamination = Number(document.getElementById("contamination").value);
  const estimators = Number(document.getElementById("estimators").value);

  if (!file) return showMessage("Please choose a CSV file.", "error");
  if (!Number.isFinite(contamination) || contamination < 0.001 || contamination > 0.5)
    return showMessage("Contamination must be between 0.001 and 0.5.", "error");
  if (!Number.isInteger(estimators) || estimators < 10 || estimators > 1000)
    return showMessage("Estimators must be an integer between 10 and 1000.", "error");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("contamination", String(contamination));
  formData.append("n_estimators", String(estimators));

  analyzeButton.disabled = true;
  analyzeButton.textContent = "Analyzing...";
  showMessage("Analyzing your dataset. Please wait...", "");

  try {
    const response = await fetch("/analyze", { method: "POST", body: formData });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Analysis failed.");

    resultRows = data.results;
    document.getElementById("total").textContent = data.total_records;
    document.getElementById("normal").textContent = data.normal_records;
    document.getElementById("anomalies").textContent = data.anomaly_records;
    document.getElementById("rate").textContent = `${data.anomaly_rate}%`;
    document.getElementById("resultsSection").classList.remove("hidden");

    renderChart(resultRows, data.x_feature, data.y_feature);
    renderTable(resultRows);
    showMessage("Analysis completed successfully.", "success");
    document.getElementById("resultsSection").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    showMessage(error.message, "error");
  } finally {
    analyzeButton.disabled = false;
    analyzeButton.textContent = "Run anomaly detection";
  }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

function renderChart(rows, xFeature, yFeature) {
  const normal = rows.filter(row => row.Anomaly === "Normal");
  const anomalies = rows.filter(row => row.Anomaly === "Anomaly");
  const traces = [
    {
      x: normal.map(row => row[xFeature]), y: normal.map(row => row[yFeature]),
      mode: "markers", type: "scatter", name: "Normal",
      marker: { size: 8, opacity: 0.75 },
      text: normal.map((_, i) => `Normal record ${i + 1}`), hovertemplate: `${xFeature}: %{x}<br>${yFeature}: %{y}<extra>Normal</extra>`
    },
    {
      x: anomalies.map(row => row[xFeature]), y: anomalies.map(row => row[yFeature]),
      mode: "markers", type: "scatter", name: "Anomaly",
      marker: { size: 10, symbol: "x" },
      hovertemplate: `${xFeature}: %{x}<br>${yFeature}: %{y}<extra>Anomaly</extra>`
    }
  ];
  Plotly.newPlot("chart", traces, {
    title: "Normal vs Anomalous Records",
    paper_bgcolor: "#141e31", plot_bgcolor: "#0d1728",
    font: { color: "#edf4ff" },
    xaxis: { title: xFeature, gridcolor: "#293a54" },
    yaxis: { title: yFeature, gridcolor: "#293a54" },
    legend: { orientation: "h", y: -0.2 },
    margin: { t: 55, r: 20, b: 65, l: 60 }
  }, { responsive: true, displaylogo: false });
}

function renderTable(rows) {
  const head = document.getElementById("tableHead");
  const body = document.getElementById("tableBody");
  const columns = Object.keys(rows[0] || {});
  head.innerHTML = `<tr>${columns.map(col => `<th>${escapeHTML(col)}</th>`).join("")}</tr>`;
  body.innerHTML = rows.slice(0, 100).map(row =>
    `<tr>${columns.map(col => {
      const value = row[col] == null ? "" : row[col];
      if (col === "Anomaly") {
        const cls = value === "Anomaly" ? "anomaly" : "normal";
        return `<td><span class="tag ${cls}">${escapeHTML(value)}</span></td>`;
      }
      return `<td>${escapeHTML(String(value))}</td>`;
    }).join("")}</tr>`
  ).join("");
  document.getElementById("tableInfo").textContent =
    `Showing ${Math.min(rows.length, 100)} of ${rows.length} records.`;
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

document.getElementById("downloadButton").addEventListener("click", () => {
  if (!resultRows.length) return;
  const columns = Object.keys(resultRows[0]);
  const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [
    columns.map(quote).join(","),
    ...resultRows.map(row => columns.map(column => quote(row[column])).join(","))
  ].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "anomaly_detection_results.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
