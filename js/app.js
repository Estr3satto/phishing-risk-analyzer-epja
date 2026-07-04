// app.js
// Punto de entrada principal del prototipo.
// Este archivo conecta la interfaz con el motor de análisis.

import { analyzeInput } from "./analyzer.js";

import {
  renderAnalysisResult,
  renderHistory,
  resetUI,
  showValidationMessage,
  clearValidationMessage
} from "./ui.js";

import {
  saveAnalysis,
  getHistory,
  clearHistory
} from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("app.js cargado correctamente");

  let lastResult = null;

  const userInput = document.getElementById("userInput");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const clearBtn = document.getElementById("clearBtn");
  const copyBtn = document.getElementById("copyBtn");
  const exportBtn = document.getElementById("exportBtn");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  if (!userInput || !analyzeBtn || !clearBtn || !copyBtn || !exportBtn || !clearHistoryBtn) {
    console.error("No se encontraron todos los elementos necesarios del HTML.");
    return;
  }

  renderHistory(getHistory());

  analyzeBtn.addEventListener("click", () => {
    console.log("Botón Analizar presionado");

    const input = userInput.value.trim();

    if (!input) {
      showValidationMessage("Debe ingresar una URL, correo o mensaje antes de analizar.");
      return;
    }

    clearValidationMessage();

    const result = analyzeInput(input);
    lastResult = result;

    renderAnalysisResult(result);

    const updatedHistory = saveAnalysis(result);
    renderHistory(updatedHistory);
  });

  clearBtn.addEventListener("click", () => {
    lastResult = null;
    resetUI();
  });

  copyBtn.addEventListener("click", async () => {
    if (!lastResult) return;

    const summary = buildTextSummary(lastResult);

    try {
      await navigator.clipboard.writeText(summary);
      alert("Resumen copiado al portapapeles.");
    } catch {
      alert("No fue posible copiar el resumen automáticamente.");
    }
  });

  exportBtn.addEventListener("click", () => {
    if (!lastResult) return;

    const summary = buildTextSummary(lastResult);
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "resultado-analisis-phishing.txt";
    link.click();

    URL.revokeObjectURL(url);
  });

  clearHistoryBtn.addEventListener("click", () => {
    const confirmDelete = confirm("¿Desea borrar el historial local de análisis?");

    if (!confirmDelete) return;

    clearHistory();
    renderHistory([]);
  });
});

function buildTextSummary(result) {
  const indicators = result.indicators.length > 0
    ? result.indicators
        .map((item) => `- ${item.description} (+${item.score} puntos)`)
        .join("\n")
    : "- No se detectaron indicadores relevantes.";

  const recommendations = result.recommendations
    .map((item) => `- ${item}`)
    .join("\n");

  return `
ANÁLISIS PREVENTIVO DE INDICIOS DE PHISHING

Tipo detectado: ${result.type}
Puntaje: ${result.score}/100
Nivel estimado: ${result.riskLevel}
Fecha de análisis: ${new Date(result.analyzedAt).toLocaleString("es-CL")}

Indicadores detectados:
${indicators}

Recomendaciones preventivas:
${recommendations}

Advertencia:
Este sistema entrega una estimación aproximada basada en indicadores observables.
No confirma de manera definitiva si una URL, correo o mensaje es malicioso.
Ante dudas, no ingrese credenciales, no descargue archivos y verifique la información por canales oficiales.
`.trim();
}