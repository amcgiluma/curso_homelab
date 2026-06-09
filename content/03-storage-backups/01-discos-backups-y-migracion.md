---
title: "Discos actuales, backups y migración futura"
slug: "discos-backups-y-migracion"
order: 1
summary: "Diseñar almacenamiento realista con un segundo disco de peor salud y futuros discos de 8 TB."
checklist:
  - id: clasificar-discos
    label: "Etiquetar el disco principal y el segundo disco con uso permitido."
  - id: backup-externo
    label: "Definir al menos un destino de backup fuera del servidor."
  - id: plan-8tb
    label: "Crear nota de migracion para cuando lleguen los discos de 8 TB."
---

# Discos actuales, backups y migración futura

Con dos discos pequeños y uno de peor salud, el homelab inicial debe evitar prometer un NAS serio. El objetivo es aprender, operar y guardar lo importante fuera del propio servidor.

## Teoría

Política inicial:

| Destino | Uso |
| --- | --- |
| Disco principal | Proxmox, VMs base, Vaultwarden, Keycloak, DNS y Traefik |
| Segundo disco | Descargas, contenedores no críticos y copias locales de conveniencia |
| Backup externo | Configuración, secretos exportados, volúmenes importantes y documentación |
| Discos 8 TB futuros | NAS, media, Nextcloud serio, datasets y backups locales reales |

Una copia en el segundo disco no cuenta como backup fiable si el servidor completo se rompe, se roba, se quema o se cifra.

## Manos a la obra

Lista storage y crea una nota de política:

```compare
# CMD
pvesm status
mkdir -p ~/homelab/docs
cat > ~/homelab/docs/storage-policy.md <<'EOF'
# Politica de storage

- local-lvm: VMs y servicios importantes
- disco-secundario: datos prescindibles y copias locales
- backup-real: fuera del servidor
- futuro: migrar media/NAS a discos de 8 TB
EOF
cat ~/homelab/docs/storage-policy.md
# OUT
# Politica de storage
...
```

## Flags y variantes

| Comando / opción | Para qué sirve |
| --- | --- |
| `pvesm status` | Ver storages Proxmox |
| `vzdump` | Crear backups de VM/LXC desde Proxmox |
| `PBS` | Proxmox Backup Server, útil con almacenamiento dedicado |
| `rsync` | Copias sencillas a otro destino |
| `restic` | Backups cifrados y deduplicados |
| `SMART` | Señales tempranas de fallo de disco |

## Pruébalo tú

1. Decide qué storage recibirá VMs críticas.
2. Decide qué puede vivir en el segundo disco sin drama si se pierde.
3. Haz una copia de prueba de una VM pequeña.
4. Restaura o valida esa copia en un entorno controlado.
5. Escribe qué moverás cuando lleguen los discos de 8 TB.

## Errores comunes

- **Confundir snapshot con backup**: un snapshot no sustituye una copia recuperable.
- **Guardar secretos solo en Vaultwarden dentro del mismo servidor**: exporta y guarda una copia externa cifrada.
- **Llenar discos antes de monitorizarlos**: deja margen libre para snapshots, logs y actualizaciones.

> Idea clave: el segundo disco puede ayudar, pero los datos importantes necesitan una copia fuera del servidor.
