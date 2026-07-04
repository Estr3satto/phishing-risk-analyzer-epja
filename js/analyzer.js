// analyzer.js
// Motor principal de análisis heurístico.

import {
  URL_SHORTENERS,
  SUSPICIOUS_URL_WORDS,
  INSTITUTION_WORDS,
  MESSAGE_PATTERNS,
  RULE_SCORES
} from "./rules.js";

import { normalizeScore, classifyRisk } from "./scoring.js";
import { buildRecommendations } from "./recommendations.js";

export function analyzeInput(rawInput) {
  const input = rawInput.trim();
  const type = detectInputType(input);

  let result;

  if (type === "URL") {
    result = analyzeUrl(input);
  } else {
    result = analyzeMessage(input);
  }

  const finalScore = normalizeScore(result.score);
  const risk = classifyRisk(finalScore);
  const recommendations = buildRecommendations(result.indicators);

  return {
    originalInput: input,
    type,
    score: finalScore,
    riskLevel: risk.level,
    riskClass: risk.className,
    riskDescription: risk.description,
    indicators: result.indicators,
    recommendations,
    analyzedAt: new Date().toISOString()
  };
}

function detectInputType(input) {
  const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;

  if (urlRegex.test(input)) {
    return "URL";
  }

  return "Mensaje o correo";
}

function analyzeUrl(input) {
  const indicators = [];
  let score = 0;

  const normalizedUrl = input.toLowerCase();
  let urlObject = null;

  try {
    const urlWithProtocol = normalizedUrl.startsWith("http")
      ? normalizedUrl
      : `https://${normalizedUrl}`;

    urlObject = new URL(urlWithProtocol);
  } catch {
    return analyzeMessage(input);
  }

  const hostname = urlObject.hostname;
  const fullUrl = urlObject.href;

  if (normalizedUrl.startsWith("http://")) {
    addIndicator(indicators, {
      id: "url_http",
      description: "La URL utiliza HTTP en vez de HTTPS.",
      score: RULE_SCORES.URL_HTTP,
      recommendation:
        "Verifique si el sitio oficial utiliza HTTPS antes de ingresar información sensible."
    });
    score += RULE_SCORES.URL_HTTP;
  }

  if (URL_SHORTENERS.some((shortener) => hostname.includes(shortener))) {
    addIndicator(indicators, {
      id: "url_shortener",
      description: "La URL utiliza un servicio de acortamiento de enlaces.",
      score: RULE_SCORES.URL_SHORTENER,
      recommendation:
        "Evite abrir enlaces acortados si no conoce su origen o no puede verificar su destino."
    });
    score += RULE_SCORES.URL_SHORTENER;
  }

  if (fullUrl.length > 90) {
    addIndicator(indicators, {
      id: "url_long",
      description: "La URL tiene una longitud elevada.",
      score: RULE_SCORES.URL_LONG,
      recommendation:
        "Revise cuidadosamente URLs demasiado largas, especialmente si contienen muchos parámetros o texto confuso."
    });
    score += RULE_SCORES.URL_LONG;
  }

  const subdomainCount = hostname.split(".").length - 2;

  if (subdomainCount >= 3) {
    addIndicator(indicators, {
      id: "url_subdomains",
      description: "La URL presenta exceso de subdominios.",
      score: RULE_SCORES.URL_SUBDOMAINS,
      recommendation:
        "Revise el dominio principal del sitio y confirme que corresponda a la entidad oficial."
    });
    score += RULE_SCORES.URL_SUBDOMAINS;
  }

  const suspiciousWordsFound = SUSPICIOUS_URL_WORDS.filter((word) =>
    normalizedUrl.includes(word)
  );

  if (suspiciousWordsFound.length > 0) {
    addIndicator(indicators, {
      id: "url_suspicious_words",
      description: `La URL contiene palabras sensibles: ${suspiciousWordsFound.join(", ")}.`,
      score: RULE_SCORES.URL_SUSPICIOUS_WORDS,
      recommendation:
        "Desconfíe de enlaces que usen palabras relacionadas con inicio de sesión, verificación o actualización de cuenta."
    });
    score += RULE_SCORES.URL_SUSPICIOUS_WORDS;
  }

  if (/--|_{2,}|%|@/.test(fullUrl)) {
    addIndicator(indicators, {
      id: "url_strange_chars",
      description: "La URL contiene caracteres o patrones poco habituales.",
      score: RULE_SCORES.URL_STRANGE_CHARS,
      recommendation:
        "Revise si la URL utiliza símbolos, guiones o caracteres que dificulten reconocer el dominio real."
    });
    score += RULE_SCORES.URL_STRANGE_CHARS;
  }

  const institutionMatches = INSTITUTION_WORDS.filter((word) =>
    hostname.includes(word)
  );

  const hasImpersonationPattern =
    institutionMatches.length > 0 &&
    /login|verify|secure|update|verificar|actualizar|cuenta|clave/.test(normalizedUrl);

  if (hasImpersonationPattern) {
    addIndicator(indicators, {
      id: "url_impersonation",
      description:
        "La URL podría intentar imitar una institución, plataforma o servicio conocido.",
      score: RULE_SCORES.URL_IMPERSONATION,
      recommendation:
        "Ingrese manualmente al sitio oficial desde el navegador y no desde el enlace recibido."
    });
    score += RULE_SCORES.URL_IMPERSONATION;
  }

  return { score, indicators };
}

function analyzeMessage(input) {
  const indicators = [];
  let score = 0;

  const normalizedText = input.toLowerCase();

  if (containsAny(normalizedText, MESSAGE_PATTERNS.urgency)) {
    addIndicator(indicators, {
      id: "msg_urgency",
      description: "El mensaje presenta tono de urgencia, presión o amenaza.",
      score: RULE_SCORES.MSG_URGENCY,
      recommendation:
        "Desconfíe de mensajes que presionan para actuar de inmediato o amenazan con bloqueos."
    });
    score += RULE_SCORES.MSG_URGENCY;
  }

  if (containsAny(normalizedText, MESSAGE_PATTERNS.credentials)) {
    addIndicator(indicators, {
      id: "msg_credentials",
      description:
        "El mensaje solicita o menciona credenciales, claves o datos personales.",
      score: RULE_SCORES.MSG_CREDENTIALS,
      recommendation:
        "No entregue contraseñas, códigos, tokens, PIN o datos personales mediante mensajes no verificados."
    });
    score += RULE_SCORES.MSG_CREDENTIALS;
  }

  if (containsAny(normalizedText, MESSAGE_PATTERNS.rewards)) {
    addIndicator(indicators, {
      id: "msg_reward",
      description:
        "El mensaje promete premios, beneficios o recompensas inesperadas.",
      score: RULE_SCORES.MSG_REWARD,
      recommendation:
        "Verifique cualquier premio o beneficio inesperado directamente con la entidad supuestamente emisora."
    });
    score += RULE_SCORES.MSG_REWARD;
  }

  if (/(https?:\/\/|www\.|[\w-]+\.[a-z]{2,})/i.test(input)) {
    addIndicator(indicators, {
      id: "msg_links",
      description: "El mensaje contiene uno o más enlaces.",
      score: RULE_SCORES.MSG_LINKS,
      recommendation:
        "No abra enlaces recibidos por mensajes inesperados sin confirmar previamente su legitimidad."
    });
    score += RULE_SCORES.MSG_LINKS;
  }

  if (containsAny(normalizedText, MESSAGE_PATTERNS.suspiciousWriting)) {
    addIndicator(indicators, {
      id: "msg_writing",
      description:
        "El mensaje contiene expresiones o redacción comúnmente asociadas a mensajes sospechosos.",
      score: RULE_SCORES.MSG_WRITING,
      recommendation:
        "Revise la redacción, el remitente y el contexto antes de confiar en el mensaje."
    });
    score += RULE_SCORES.MSG_WRITING;
  }

  if (containsAny(normalizedText, MESSAGE_PATTERNS.impersonation)) {
    addIndicator(indicators, {
      id: "msg_impersonation",
      description:
        "El mensaje aparenta provenir de una entidad, autoridad, institución o soporte.",
      score: RULE_SCORES.MSG_IMPERSONATION,
      recommendation:
        "Contacte a la entidad por sus canales oficiales antes de responder o ingresar información."
    });
    score += RULE_SCORES.MSG_IMPERSONATION;
  }

  return { score, indicators };
}

function containsAny(text, patterns) {
  return patterns.some((pattern) => text.includes(pattern));
}

function addIndicator(indicators, indicator) {
  indicators.push(indicator);
}