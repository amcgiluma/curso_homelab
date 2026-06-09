---
title: "Docker, Traefik, Keycloak y Vaultwarden"
slug: "docker-traefik-keycloak-vaultwarden"
order: 1
summary: "Crear la VM de servicios base y desplegar identidad, proxy y contraseñas con Compose."
checklist:
  - id: docker-core
    label: "Instalar Docker Engine y Compose plugin en la VM core."
  - id: traefik-interno
    label: "Levantar Traefik y publicar un dashboard interno protegido."
  - id: keycloak-vaultwarden
    label: "Levantar Keycloak y Vaultwarden con backups documentados."
---

# Docker, Traefik, Keycloak y Vaultwarden

Esta fase crea el corazón del homelab. Docker Compose será el formato principal para desplegar servicios; Traefik gestionará rutas; Keycloak centralizará identidad cuando el servicio lo soporte; Vaultwarden guardará credenciales.

## Teoría

Orden recomendado:

| Paso | Resultado |
| --- | --- |
| Docker y Compose | Base común para servicios |
| Traefik interno | HTTPS y rutas por nombre |
| Vaultwarden | Contraseñas desde el inicio |
| Keycloak | SSO para servicios compatibles |
| Backups | Copias antes de meter datos reales |

No fuerces Keycloak en servicios que no lo soporten bien. Vaultwarden debe estar operativo incluso si Keycloak cae.

## Manos a la obra

Valida Docker en la VM core:

```compare
# CMD
docker --version
docker compose version
docker network create proxy
docker network ls | grep proxy
# OUT
Docker version <version>, build <hash>
Docker Compose version v<version>
<network-id>   proxy   bridge   local
```

## Flags y variantes

| Comando / opción | Para qué sirve |
| --- | --- |
| `docker compose up -d` | Arranca servicios en segundo plano |
| `restart: unless-stopped` | Reinicia servicios tras reinicio del host |
| `networks: proxy` | Conecta servicios a Traefik |
| `labels` | Declara rutas de Traefik |
| `depends_on` | Orden básico de arranque |
| `.env` | Variables no versionadas del stack |

## Pruébalo tú

1. Instala Docker en `vm-core-01`.
2. Crea la red `proxy`.
3. Copia el ejemplo `examples/core-services`.
4. Rellena `.env` con dominio interno y contraseñas fuertes.
5. Arranca primero Traefik y después Vaultwarden/Keycloak.

## Errores comunes

- **Subir `.env` con secretos**: usa `.env.example` para documentar sin filtrar credenciales.
- **Meter todos los servicios en la red proxy**: solo los que necesiten reverse proxy.
- **Depender de Keycloak para Vaultwarden**: las contraseñas deben seguir accesibles si SSO falla.

> Idea clave: Traefik, Vaultwarden y Keycloak son infraestructura; trátalos como servicios críticos desde el primer día.
