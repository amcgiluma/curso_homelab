---
title: "Saneamiento inicial de Proxmox"
slug: "saneamiento-inicial"
order: 1
summary: "Revisar repositorios, actualizaciones, acceso, SMART y recursos antes de crear VMs."
checklist:
  - id: repos-ok
    label: "Comprobar repositorios y actualizar Proxmox sin errores."
  - id: smart-ok
    label: "Revisar SMART de ambos discos y anotar el segundo como no critico."
  - id: usuario-2fa
    label: "Crear usuario administrativo personal y activar 2FA si procede."
---

# Saneamiento inicial de Proxmox

Asumimos que Proxmox ya está instalado. Antes de crear máquinas, hay que validar que la base no tiene repositorios rotos, discos sin revisar ni acceso administrativo improvisado.

## Teoría

Un baseline mínimo debe responder a estas preguntas:

| Área | Pregunta |
| --- | --- |
| Repositorios | ¿El sistema puede actualizarse sin usar repos empresariales si no tienes suscripción? |
| Disco | ¿Qué disco es fiable y cuál solo sirve para usos prescindibles? |
| Acceso | ¿Tienes usuario propio, contraseña fuerte y 2FA? |
| Red | ¿La IP de Proxmox es fija y documentada? |
| Backups | ¿Sabes dónde se guardará la primera copia recuperable? |

## Manos a la obra

Desde la shell de Proxmox, revisa versión, repositorios y discos:

```compare
# CMD
pveversion
apt update
lsblk -o NAME,SIZE,TYPE,MOUNTPOINTS,MODEL
smartctl -H /dev/sda
smartctl -H /dev/sdb
# OUT
pve-manager/<version>/...
...
NAME   SIZE TYPE MOUNTPOINTS MODEL
sda    238G disk ...
sdb    238G disk ...
SMART overall-health self-assessment test result: PASSED
```

La salida exacta cambia según nombres de disco. Si `smartctl` no existe, instala `smartmontools`.

## Flags y variantes

| Comando / flag | Para qué sirve |
| --- | --- |
| `pveversion` | Muestra versión de Proxmox VE |
| `apt update` | Valida repositorios configurados |
| `lsblk -o ...` | Lista discos con columnas útiles |
| `smartctl -H` | Resumen rápido de salud SMART |
| `smartctl -a` | Informe SMART completo |
| `pvesm status` | Estado de storages definidos en Proxmox |

## Pruébalo tú

1. Ejecuta los comandos desde la shell de Proxmox.
2. Guarda la salida relevante en `~/homelab/docs/inventario.md`.
3. Marca el disco principal como destino preferido para VMs importantes.
4. Marca el segundo disco como no crítico.
5. Entra en la UI y revisa usuarios, realm y 2FA.

## Errores comunes

- **Actualizar sin revisar repositorios**: puede fallar por repos enterprise no configurados para tu caso.
- **Ignorar avisos SMART**: un disco débil no debe contener datos únicos.
- **Usar siempre `root`**: crea una cuenta personal y limita el uso de root a mantenimiento.

> Idea clave: no construyas servicios sobre una base que aún no sabes actualizar, acceder y recuperar.
