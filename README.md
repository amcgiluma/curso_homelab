# Curso Homelab Proxmox

Curso self-paced y sin exámenes para montar un homelab Proxmox útil desde cero operativo: red privada, DNS, HTTPS interno, identidad, contraseñas, backups, observabilidad, servicios DevOps y una ruta futura hacia NAS con discos grandes.

La plataforma reutiliza el patrón de los cursos existentes: React + Vite + Tailwind en el frontend, FastAPI en el backend y lecciones Markdown con comandos y salidas esperadas. Además añade checklist operativo por lección para seguir tareas reales del servidor.

## Objetivo

Construir una arquitectura progresiva sobre un servidor con:

- Dell OptiPlex 3060 MT.
- Intel i5-8500, 6 núcleos.
- 32 GB de RAM.
- Disco principal de 256 GB para Proxmox, VMs y servicios importantes.
- Segundo disco de 256 GB con peor salud, solo para datos no críticos y copias locales de conveniencia.
- Futura ampliación con discos de 8 TB para NAS, media y backups locales serios.

## Módulos

| # | Módulo | Contenido |
| --- | --- | --- |
| 00 | Roadmap e inventario | Límites, convenciones, MVP y futuro |
| 01 | Baseline Proxmox | Repos, updates, usuarios, SMART y red |
| 02 | Red privada, DNS y HTTPS | VPN primero, DNS interno y Traefik |
| 03 | Storage y backups | Política de discos, copias y migración |
| 04 | Plantillas, VMs y LXC | Arquitectura ligera y cloud-init |
| 05 | Servicios core | Docker, Traefik, Keycloak y Vaultwarden |
| 06 | Seguridad y observabilidad | Logs, hardening, Uptime Kuma y rollback |
| 07 | DevOps y portfolio | Forgejo/Gitea, runners, registry y docs |
| 08 | Productividad y media | Nextcloud, Jellyfin y descargas con límites |
| 09 | Automatización y Hermes | n8n, Hermes y APIs externas |
| 10 | Publicación controlada | Dominio, HTTPS público y checklist de exposición |
| 11 | Migración a discos de 8 TB | NAS, datasets, backups y migración |

## Requisitos

- Proxmox VE ya instalado.
- Acceso administrativo al nodo Proxmox.
- Una máquina cliente para entrar por navegador y SSH.
- Conocimientos básicos de Linux, Docker y redes domésticas.
- Dominio propio recomendado para la fase de HTTPS y publicación.

## Arranque rápido

### Con Docker Compose

```bash
docker compose -f docker-compose.dev.yml up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8000/api/modules

Producción local:

```bash
docker compose up --build -d
```

- App: http://localhost:8080

### Local sin contenedores

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Estructura

```text
.
├── backend/
├── content/
├── examples/
│   ├── core-services/
│   └── docs/
├── frontend/
├── scripts/
├── docker-compose.dev.yml
└── docker-compose.yml
```

## Checklists

Las lecciones pueden declarar tareas en el frontmatter:

```yaml
checklist:
  - id: smart-main-disk
    label: "Comprobar SMART del disco principal"
```

La app guarda el estado en `localStorage`, separado del progreso de lecciones.

## Ejemplos

- `examples/docs/inventario.md`: plantilla de inventario y convenciones.
- `examples/core-services/`: Compose inicial para Traefik, Keycloak y Vaultwarden.

No guardes secretos reales en Git. Usa `.env.example` para documentar variables y `.env` local para valores reales.

## Deploy en Vercel

El repositorio incluye `vercel.json` para desplegar la app como sitio estático. El build genera `frontend/public/content.json` desde las lecciones Markdown y después compila el frontend.

Configuración esperada al importar el repo en Vercel:

| Campo | Valor |
| --- | --- |
| Framework Preset | Other |
| Install Command | `cd frontend && npm ci` |
| Build Command | `node scripts/build-content.mjs && cd frontend && npm run build` |
| Output Directory | `frontend/dist` |

No hace falta desplegar el backend en Vercel para el modo estático.
