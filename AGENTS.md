# AGENTS.md

Este proyecto contiene el Curso Homelab Proxmox.

## Normas de contenido

- Escribe las lecciones en español.
- No añadas exámenes prácticos.
- Mantén el formato: teoría, manos a la obra, flags y variantes, pruébalo tú, errores comunes e idea clave.
- Cada lección debe incluir al menos un bloque `compare` cuando haya comandos verificables.
- Usa checklists en frontmatter para tareas reales del servidor.
- No incluyas secretos reales, tokens, dominios privados sensibles ni contraseñas.

## Estructura

- `content/`: módulos y lecciones Markdown.
- `examples/`: ejemplos reproducibles y plantillas.
- `frontend/`: app React/Vite.
- `backend/`: API FastAPI para servir contenido.
- `scripts/build-content.mjs`: genera `frontend/public/content.json` para despliegue estático.

## Verificación recomendada

```bash
node scripts/build-content.mjs
cd frontend
npm run build
```
