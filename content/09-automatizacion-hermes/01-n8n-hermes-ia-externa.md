---
title: "n8n, Hermes e IA externa"
slug: "n8n-hermes-ia-externa"
order: 1
summary: "Integrar automatizaciones para correo, canal de YouTube y tareas personales sin saturar el servidor."
checklist:
  - id: hermes-alcance
    label: "Definir que tareas hara Hermes y que datos puede manejar."
  - id: n8n-secrets
    label: "Guardar tokens/API keys fuera del repositorio."
  - id: no-llm-local
    label: "Confirmar que no se desplegara LLM local en este hardware."
---

# n8n, Hermes e IA externa

La parte de IA no será el centro del homelab. Hermes será un servicio personal para ayudarte con correo, conversaciones con empresas y tareas del canal, apoyado en APIs externas.

## Teoría

En este hardware no compensa montar un LLM local serio. El diseño recomendado:

| Pieza | Uso |
| --- | --- |
| Hermes | Servicio personal o API propia |
| n8n | Orquestación de flujos |
| APIs externas | IA, correo, calendario o integraciones |
| Vaultwarden | Custodia manual de credenciales |
| `.env` o secrets | Variables de ejecución no versionadas |

La clave es controlar datos sensibles: correo, contactos, empresas y tokens.

## Manos a la obra

Prepara un `.env.example` sin secretos:

```compare
# CMD
mkdir -p ~/homelab/hermes
cat > ~/homelab/hermes/.env.example <<'EOF'
HERMES_PUBLIC_URL=https://hermes.home.arpa
N8N_HOST=n8n.home.arpa
OPENAI_API_KEY=replace-me
MAIL_PROVIDER=replace-me
EOF
sed -n '1,4p' ~/homelab/hermes/.env.example
# OUT
HERMES_PUBLIC_URL=https://hermes.home.arpa
N8N_HOST=n8n.home.arpa
OPENAI_API_KEY=replace-me
MAIL_PROVIDER=replace-me
```

## Flags y variantes

| Elemento | Para qué sirve |
| --- | --- |
| `n8n` | Flujos visuales y automatización |
| `webhook` | Entrada desde otros servicios |
| `.env.example` | Documenta variables sin filtrar secretos |
| API externa | Modelo IA fuera del servidor |
| rate limit | Evita costes o abuso accidental |

## Pruébalo tú

1. Escribe tres casos de uso reales de Hermes.
2. Marca qué datos personales toca cada flujo.
3. Define nombres DNS `hermes` y `n8n`.
4. Crea `.env.example`, no `.env` versionado.
5. Decide qué logs deben retenerse y cuáles no.

## Errores comunes

- **Guardar API keys en Git**: nunca.
- **Automatizar correo sin límites**: añade aprobaciones manuales para mensajes importantes.
- **Montar IA local por estética**: si no hay recursos, usa APIs externas y aprende integración.

> Idea clave: Hermes debe resolver tareas reales sin convertir el servidor en una máquina de IA local.
