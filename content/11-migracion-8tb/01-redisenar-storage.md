---
title: "Rediseñar storage cuando lleguen los discos grandes"
slug: "redisenar-storage"
order: 1
summary: "Planificar NAS, datasets, backups y migración desde los discos actuales."
checklist:
  - id: inventario-nuevos-discos
    label: "Comprobar SMART y capacidad real de los discos de 8 TB."
  - id: plan-migracion
    label: "Escribir orden de migracion por servicio y ventana de mantenimiento."
  - id: prueba-restauracion
    label: "Probar restauracion antes de borrar datos del storage antiguo."
---

# Rediseñar storage cuando lleguen los discos grandes

Los discos de 8 TB cambian el homelab: ya puedes plantear NAS, media y backups locales con más sentido. La migración debe ser planificada, no una copia improvisada.

## Teoría

Decisiones que habrá que tomar:

| Decisión | Pregunta |
| --- | --- |
| ZFS, mirror o layout | ¿Priorizas capacidad o tolerancia a fallo? |
| OMV/NAS | ¿Quieres gestor NAS separado o storage directo en Proxmox? |
| Datasets | ¿Separar media, backups, documentos y descargas? |
| Backups | ¿Qué sale fuera del servidor? |
| Migración | ¿Qué servicio se mueve primero y cómo se valida? |

Incluso con discos grandes, backup local no sustituye copia externa.

## Manos a la obra

Cuando instales los discos, empieza por inventario:

```compare
# CMD
lsblk -o NAME,SIZE,TYPE,MODEL,SERIAL
smartctl -H /dev/sdX
smartctl -a /dev/sdX | grep -E "Power_On_Hours|Reallocated|Pending|Offline"
# OUT
NAME   SIZE TYPE MODEL        SERIAL
sdX    7.3T disk <modelo>     <serial>
SMART overall-health self-assessment test result: PASSED
...
```

Sustituye `/dev/sdX` por el disco real. No copies comandos destructivos sin revisar nombres.

## Flags y variantes

| Opción | Para qué sirve |
| --- | --- |
| ZFS mirror | Tolerancia a fallo sacrificando capacidad |
| ZFS single + backup | Más capacidad, menos tolerancia local |
| OMV | Gestión NAS y SMB desde interfaz |
| PBS | Backups deduplicados de Proxmox |
| `rsync --dry-run` | Simular migración antes de copiar |
| `smartctl -a` | Revisar salud completa del disco |

## Pruébalo tú

1. Instala físicamente los discos y revisa SMART.
2. Decide layout antes de crear pools.
3. Haz backup de servicios antes de migrar.
4. Migra primero un servicio no crítico.
5. Valida arranque, permisos, DNS y backup.

## Errores comunes

- **Crear pools sin revisar nombres de disco**: puedes borrar el disco equivocado.
- **Mover todos los servicios el mismo día**: migra por lotes.
- **Creer que RAID/ZFS es backup**: tolerancia a fallo no es recuperación ante borrado o ransomware.

> Idea clave: los discos grandes habilitan el NAS serio, pero la disciplina de backup sigue siendo obligatoria.
