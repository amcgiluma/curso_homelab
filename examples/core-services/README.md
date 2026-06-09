# Core services

Ejemplo base para la VM `vm-core-01`. No copies este stack a producción sin revisar dominios, contraseñas, rutas de volúmenes y política de backups.

## Uso

```bash
cp .env.example .env
docker network create proxy
docker compose up -d
```

Servicios previstos:

| Servicio | Uso |
| --- | --- |
| Traefik | Reverse proxy interno |
| PostgreSQL | Base para Keycloak |
| Keycloak | Identidad/SSO |
| Vaultwarden | Gestor de contraseñas |

Los secretos reales deben vivir en `.env`, no en Git.
