// rules.js
// Este archivo centraliza las reglas heurísticas del prototipo.
// Cada regla posee un identificador, categoría, descripción, puntaje y recomendación.

export const URL_SHORTENERS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "buff.ly",
  "cutt.ly",
  "rebrand.ly"
];

export const SUSPICIOUS_URL_WORDS = [
  "login",
  "verify",
  "secure",
  "update",
  "account",
  "password",
  "signin",
  "verificar",
  "actualizar",
  "banco",
  "cuenta",
  "clave",
  "seguridad"
];

export const INSTITUTION_WORDS = [
  "banco",
  "bank",
  "santander",
  "estado",
  "falabella",
  "paypal",
  "google",
  "microsoft",
  "office",
  "netflix",
  "instagram",
  "facebook",
  "correos",
  "servicio",
  "educacion",
  "colegio",
  "instituto"
];

export const MESSAGE_PATTERNS = {
  urgency: [
    "urgente",
    "inmediato",
    "hoy",
    "último aviso",
    "ultimo aviso",
    "24 horas",
    "ahora",
    "de inmediato",
    "su cuenta será bloqueada",
    "su cuenta sera bloqueada",
    "bloquearemos",
    "suspendida",
    "suspendido"
  ],

  credentials: [
    "contraseña",
    "contrasena",
    "clave",
    "credenciales",
    "usuario",
    "rut",
    "datos personales",
    "número de tarjeta",
    "numero de tarjeta",
    "código de seguridad",
    "codigo de seguridad",
    "cvv",
    "token",
    "pin"
  ],

  rewards: [
    "premio",
    "ganador",
    "felicitaciones",
    "beneficio",
    "bono",
    "regalo",
    "oferta exclusiva",
    "dinero gratis",
    "has ganado",
    "recompensa"
  ],

  impersonation: [
    "banco",
    "soporte",
    "mesa de ayuda",
    "administrador",
    "ministerio",
    "gobierno",
    "carabineros",
    "pdi",
    "servicio de impuestos",
    "institución",
    "institucion",
    "colegio",
    "rectoría",
    "rectoria",
    "dirección",
    "direccion"
  ],

  suspiciousWriting: [
    "haz click",
    "haga click",
    "pincha aquí",
    "pincha aqui",
    "ingrese aquí",
    "ingrese aqui",
    "verifique aquí",
    "verifique aqui",
    "actualize",
    "estimad@",
    "cliente querido"
  ]
};

export const RULE_SCORES = {
  URL_HTTP: 15,
  URL_SHORTENER: 15,
  URL_LONG: 10,
  URL_SUBDOMAINS: 10,
  URL_SUSPICIOUS_WORDS: 15,
  URL_STRANGE_CHARS: 10,
  URL_IMPERSONATION: 20,

  MSG_URGENCY: 15,
  MSG_CREDENTIALS: 20,
  MSG_REWARD: 15,
  MSG_LINKS: 10,
  MSG_WRITING: 10,
  MSG_IMPERSONATION: 20
};