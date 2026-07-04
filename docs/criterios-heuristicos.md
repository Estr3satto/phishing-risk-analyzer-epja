# Criterios heurísticos utilizados

## Análisis de URLs

El prototipo considera indicadores como:

- Uso de HTTP en lugar de HTTPS.
- Uso de acortadores de URL.
- Longitud excesiva de URL.
- Exceso de subdominios.
- Palabras asociadas a inicio de sesión, verificación o actualización.
- Caracteres o patrones poco habituales.
- Posible imitación de instituciones o servicios.

## Análisis de mensajes o correos

El prototipo considera indicadores como:

- Tono de urgencia o amenaza.
- Solicitud de credenciales o datos personales.
- Promesas de premios o beneficios inesperados.
- Presencia de enlaces.
- Redacción sospechosa.
- Suplantación de entidades, autoridades o plataformas.

## Scoring

Cada indicador suma puntos según su gravedad. El puntaje total se normaliza a un máximo de 100.

| Rango | Nivel |
|------:|-------|
| 0 - 30 | Riesgo bajo |
| 31 - 60 | Riesgo medio |
| 61 - 100 | Riesgo alto |