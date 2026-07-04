// recommendations.js
// Genera recomendaciones preventivas según los indicadores detectados.

export function buildRecommendations(indicators) {
  const recommendations = new Set();

  indicators.forEach((indicator) => {
    if (indicator.recommendation) {
      recommendations.add(indicator.recommendation);
    }
  });

  recommendations.add(
    "Verifique la información mediante canales oficiales antes de realizar cualquier acción."
  );

  recommendations.add(
    "No entregue contraseñas, códigos de verificación ni datos personales mediante enlaces recibidos por correo o mensaje."
  );

  if (recommendations.size === 0) {
    recommendations.add(
      "Aunque no se detecten indicadores relevantes, mantenga una conducta preventiva antes de interactuar con enlaces o solicitudes inesperadas."
    );
  }

  return Array.from(recommendations);
}