---
title: "Arquitectura ligera progresiva"
slug: "arquitectura-ligera-progresiva"
order: 1
summary: "Empezar con pocas VMs/LXC y crecer hacia el esquema completo sin gastar recursos antes de tiempo."
checklist:
  - id: vm-red
    label: "Crear o reservar LXC/VM ligera para DNS/VPN."
  - id: vm-servicios-core
    label: "Crear VM Docker principal para Traefik, Keycloak, Vaultwarden y servicios base."
  - id: plantilla-cloudinit
    label: "Preparar una plantilla cloud-init para automatizar nuevas VMs."
---

# Arquitectura ligera progresiva

El esquema final puede tener frontera, datos, IA, red y servicios. La primera versión debe ser más pequeña: menos VMs, más control y capacidad de crecer.

## Teoría

Propuesta inicial:

| Pieza | Tipo | Recursos iniciales | Uso |
| --- | --- | --- | --- |
| `lxc-red-01` | LXC o VM | 1 vCPU, 512 MB | DNS, VPN, utilidades de red |
| `vm-core-01` | VM | 2 vCPU, 6-8 GB | Docker Compose, Traefik, Keycloak, Vaultwarden |
| `vm-devops-01` | VM futura | 2 vCPU, 4-6 GB | Forgejo/Gitea, runners, registry |
| `vm-media-01` | VM futura | 2 vCPU, 4 GB | Media y descargas no críticas |

La automatización entra después de entender el flujo manual: primero creas una VM bien, luego la conviertes en plantilla y después en playbook.

## Manos a la obra

Comprueba recursos y lista máquinas:

```compare
# CMD
pvesh get /nodes/$(hostname)/status
qm list
pct list
# OUT
...
VMID NAME       STATUS     MEM(MB) BOOTDISK(GB) PID
...
VMID Status     Lock Name
...
```

## Flags y variantes

| Comando / opción | Para qué sirve |
| --- | --- |
| `qm list` | Lista VMs KVM |
| `pct list` | Lista contenedores LXC |
| `qm template` | Convierte una VM en plantilla |
| `cloud-init` | Inyecta usuario, SSH e IP al clonar |
| `cores` | vCPU asignadas a VM |
| `memory` | RAM asignada en MB |

## Pruébalo tú

1. Crea una tabla de VMID reservados.
2. Define nombres: `lxc-red-01`, `vm-core-01`, `vm-devops-01`.
3. Crea primero una VM Linux pequeña para Docker.
4. Valida SSH con clave.
5. Documenta cuánto RAM queda libre tras arrancarla.

## Errores comunes

- **Crear una VM por cada servicio desde el día uno**: consume RAM y complica backups.
- **No reservar VMIDs**: acabarás con IDs aleatorios difíciles de mantener.
- **Automatizar antes de entender el paso manual**: primero valida una vez, luego codifica.

> Idea clave: pocas piezas bien nombradas son más fáciles de operar que un diagrama completo desplegado demasiado pronto.
