---
title: "Hardening, logs y monitorización básica"
slug: "hardening-logs-monitorizacion"
order: 1
summary: "Aplicar medidas de seguridad razonables y desplegar observabilidad suficiente para operar."
checklist:
  - id: ssh-hardening
    label: "Desactivar acceso SSH inseguro y validar claves."
  - id: uptime-kuma
    label: "Monitorizar Proxmox, DNS, Traefik, Vaultwarden y Keycloak."
  - id: rutina-actualizaciones
    label: "Definir calendario de updates, snapshots y rollback."
---

# Hardening, logs y monitorización básica

Un homelab útil necesita saber cuándo algo cae y cómo volver atrás. Esta fase no busca seguridad empresarial, sino hábitos correctos y visibilidad suficiente.

## Teoría

Base mínima:

| Área | Herramienta o práctica |
| --- | --- |
| SSH | Claves, sin root remoto si no es necesario |
| Firewall | Reglas simples, exponer lo mínimo |
| Logs | `journalctl`, logs Docker y Traefik |
| Uptime | Uptime Kuma para checks HTTP/TCP |
| Intrusión | CrowdSec más adelante, cuando haya exposición real |
| Rollback | Snapshot antes de cambios importantes |

CrowdSec tiene sentido cuando publiques servicios o quieras practicar IPS. En el MVP basta con no exponer demasiado y observar lo que ya existe.

## Manos a la obra

Revisa logs y servicios:

```compare
# CMD
systemctl --failed
journalctl -p warning -n 30 --no-pager
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
# OUT
  UNIT LOAD ACTIVE SUB DESCRIPTION
0 loaded units listed.
...
NAMES        STATUS        PORTS
traefik      Up ...        80/tcp, 443/tcp
```

## Flags y variantes

| Comando / opción | Para qué sirve |
| --- | --- |
| `systemctl --failed` | Servicios del sistema fallando |
| `journalctl -p warning` | Logs de prioridad warning o superior |
| `docker logs -f` | Logs de un contenedor |
| `docker ps` | Estado de contenedores |
| `Uptime Kuma` | Checks HTTP, TCP, ping y notificaciones |
| `CrowdSec` | Detección y respuesta ante patrones de ataque |

## Pruébalo tú

1. Ejecuta los comandos en `vm-core-01`.
2. Levanta Uptime Kuma o reserva su despliegue en Compose.
3. Crea checks para DNS, Traefik, Vaultwarden y Keycloak.
4. Haz un snapshot antes de una actualización importante.
5. Documenta el procedimiento de rollback.

## Errores comunes

- **Instalar seguridad sin logs**: primero debes poder ver qué pasa.
- **Actualizar todo sin snapshot**: un homelab también necesita rollback.
- **Monitorizar solo desde dentro**: prueba también desde tu portátil conectado por VPN.

> Idea clave: seguridad práctica significa exponer poco, observar bien y poder revertir cambios.
