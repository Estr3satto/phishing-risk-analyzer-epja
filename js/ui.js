// ui.js
// Funciones encargadas de actualizar la interfaz visual.

export function renderAnalysisResult(result) {
  const emptyState = document.getElementById("emptyState");
  const resultPanel = document.getElementById("resultPanel");
  const riskBadge = document.getElementById("riskBadge");
  const scoreValue = document.getElementById("scoreValue");
  const riskLevel = document.getElementById("riskLevel");
  const riskDescription = document.getElementById("riskDescription");
  const inputType = document.getElementById("inputType");
  const indicatorsList = document.getElementById("indicatorsList");
  const recommendationsList = document.getElementById("recommendationsList");
  const copyBtn = document.getElementById("copyBtn");
  const exportBtn = document.getElementById("exportBtn");

  emptyState.classList.add("hidden");
  resultPanel.classList.remove("hidden");

  riskBadge.textContent = result.riskLevel;
  riskBadge.className = `risk-badge ${result.riskClass}`;

  scoreValue.textContent = result.score;
  riskLevel.textContent = result.riskLevel;
  riskDescription.textContent = result.riskDescription;
  inputType.textContent = result.type;

  renderList(
    indicatorsList,
    result.indicators.length > 0
      ? result.indicators.map((indicator) => `${indicator.description} (+${indicator.score} puntos)`)
      : ["No se detectaron indicadores relevantes en esta entrada."]
  );

  renderList(recommendationsList, result.recommendations);

  copyBtn.disabled = false;
  exportBtn.disabled = false;
}

export function renderHistory(history) {
  const historyList = document.getElementById("historyList");

  if (!history || history.length === 0) {
    historyList.innerHTML = `<p class="muted">No hay análisis guardados.</p>`;
    return;
  }

  historyList.innerHTML = history
    .map((item) => {
      const date = new Date(item.analyzedAt).toLocaleString("es-CL");

      return `
        <article class="history-item">
          <strong>${item.riskLevel} · ${item.score}/100</strong>
          <small>${date} · ${item.type}</small>
          <p>${escapeHtml(item.preview)}</p>
        </article>
      `;
    })
    .join("");
}

export function resetUI() {
  document.getElementById("userInput").value = "";
  document.getElementById("validationMessage").textContent = "";

  document.getElementById("emptyState").classList.remove("hidden");
  document.getElementById("resultPanel").classList.add("hidden");

  document.getElementById("indicatorsList").innerHTML =
    `<li class="muted">Aún no hay indicadores detectados.</li>`;

  document.getElementById("recommendationsList").innerHTML =
    `<li class="muted">Las recomendaciones aparecerán después del análisis.</li>`;

  document.getElementById("copyBtn").disabled = true;
  document.getElementById("exportBtn").disabled = true;
}

export function showValidationMessage(message) {
  document.getElementById("validationMessage").textContent = message;
}

export function clearValidationMessage() {
  document.getElementById("validationMessage").textContent = "";
}

function renderList(element, items) {
  element.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}