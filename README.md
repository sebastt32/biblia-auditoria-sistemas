# Biblia de Auditoría de Sistemas

Herramienta de consulta rápida para el auditor sobre **ISO/IEC 27001:2022** e **ISO/IEC 27002:2022**.

Examen final de Auditoría de Sistemas, Ingeniería de Sistemas.

**Aplicación publicada:** https://sebastt32.github.io/biblia-auditoria-sistemas/

## Qué hace

- Busca en tiempo real por palabra clave, numeral, control o concepto.
- Muestra un índice de 38 palabras clave. Al elegir una, aparecen sus fichas.
- Filtra por los cinco bloques del marco: sistema de gestión y controles organizacionales, de personas, físicos y tecnológicos.
- Cada una de las 49 fichas tiene cinco campos: norma y numeral, objetivo de control, evidencia esperada, prueba recomendada y riesgo asociado.

Es solo de consulta. No guarda datos ni genera informes.

## Cómo ejecutarla

Se puede usar directamente en el enlace de arriba. Para ejecutarla en el computador no necesita instalación ni conexión a internet.

1. Descargue o clone este repositorio.
2. Abra `index.html` en cualquier navegador.

## Cómo usarla

- Escriba en el buscador, por ejemplo `respaldos`, `8.13` o `contraseñas`.
- Presione `/` para ir al buscador desde cualquier parte.
- Haga clic en una palabra del índice o en un bloque para filtrar. Un segundo clic quita el filtro.
- La búsqueda ignora tildes y mayúsculas, y reconoce términos comunes como `backup`, `logs` o `firewall`.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Página principal |
| `estilos.css` | Presentación |
| `app.js` | Buscador, índice y filtros |
| `datos.js` | Las fichas del marco |

Para agregar o corregir una ficha se edita solo `datos.js`. El índice de palabras clave se arma solo a partir del campo `claves`.

## Aviso

Las fichas resumen el marco con redacción propia y no reemplazan el texto oficial de las normas.
