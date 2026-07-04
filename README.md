# Analizador Preventivo de Indicios de Phishing para EPJA

## Descripción

Este proyecto corresponde a un prototipo web educativo orientado a apoyar la identificación inicial de indicios de phishing en una institución educativa EPJA.

La herramienta permite ingresar una URL, correo o mensaje sospechoso, aplicar reglas heurísticas simples y entregar una estimación preventiva de riesgo mediante un puntaje entre 0 y 100.

## Objetivo

Diseñar, implementar y evaluar un prototipo web de apoyo a la identificación de indicios observables de phishing, entregando recomendaciones preventivas para estudiantes, docentes y funcionarios de una comunidad educativa EPJA.

## Características principales

- Análisis de URLs, correos y mensajes sospechosos.
- Detección básica de tipo de entrada.
- Reglas heurísticas para URL.
- Reglas heurísticas para mensajes.
- Scoring de riesgo entre 0 y 100.
- Clasificación en riesgo bajo, medio o alto.
- Visualización de indicadores detectados.
- Recomendaciones preventivas.
- Historial local en el navegador.
- Exportación de resultados en archivo `.txt`.
- Interfaz tipo dashboard educativo.

## Clasificación de riesgo

| Puntaje | Clasificación |
|--------:|---------------|
| 0 - 30 | Riesgo bajo |
| 31 - 60 | Riesgo medio |
| 61 - 100 | Riesgo alto |

## Alcance

El prototipo entrega una estimación aproximada basada en indicadores observables. No confirma de manera definitiva si una URL, correo o mensaje es malicioso.

## Consideraciones éticas

Esta herramienta no realiza campañas de phishing, no recolecta credenciales, no envía información a servidores externos y no ejecuta acciones ofensivas. Su propósito es educativo, preventivo y formativo.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Git y GitHub

## Ejecución

Abra el archivo `index.html` en un navegador o utilice la extensión Live Server en Visual Studio Code.