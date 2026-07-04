// scoring.js
// Contiene funciones para normalizar puntajes y clasificar el nivel de riesgo.

export function normalizeScore(score) {
  return Math.min(Math.max(score, 0), 100);
}

export function classifyRisk(score) {
  if (score <= 30) {
    return {
      level: "Riesgo bajo",
      className: "low",
      description:
        "La entrada presenta pocos o ningún indicador observable. Aun así, se recomienda verificar antes de ingresar información sensible."
    };
  }

  if (score <= 60) {
    return {
      level: "Riesgo medio",
      className: "medium",
      description:
        "La entrada presenta varios indicadores sospechosos. Se recomienda no interactuar hasta verificar por canales oficiales."
    };
  }

  return {
    level: "Riesgo alto",
    className: "high",
    description:
      "La entrada presenta múltiples indicadores relevantes. Se recomienda no ingresar datos, no descargar archivos y consultar por canales oficiales."
  };
}