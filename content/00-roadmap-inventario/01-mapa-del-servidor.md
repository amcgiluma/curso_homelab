---
title: "Mapa del servidor y objetivo final"
slug: "mapa-del-servidor"
order: 1
summary: "Convertir la idea del homelab en una ruta progresiva con recursos, nombres e hitos."
checklist:
  - id: inventario-hardware
    label: "Anotar CPU, RAM, discos, interfaces de red y estado de salud inicial."
  - id: elegir-convenciones
    label: "Definir prefijos de VM/LXC, rango IP y nombres DNS internos."
  - id: separar-mvp-futuro
    label: "Marcar que entra en el MVP y que queda para cuando lleguen discos de 8 TB."
---

# Mapa del servidor y objetivo final

Esta lección fija el mapa de trabajo antes de tocar Proxmox. La meta no es desplegar muchas herramientas, sino construir una base que uses de verdad y que puedas enseñar, automatizar y mantener.

## Teoría

Tu servidor actual tiene 32 GB de RAM, 6 núcleos y dos discos de 256 GB. El segundo disco tiene peor salud, así que el diseño inicial debe ser prudente:

| Recurso | Decisión inicial |
| --- | --- |
| CPU | Reservar margen para Proxmox y evitar sobredimensionar VMs |
| RAM | Empezar con pocas VMs/LXC y crecer por fases |
| Disco principal | Proxmox, VMs importantes y servicios base |
| Segundo disco | Contenedores poco importantes, descargas y copias de conveniencia |
| Discos futuros | Migración a almacenamiento serio con discos de 8 TB |

La arquitectura objetivo será progresiva: primero red privada, DNS, HTTPS interno, identidad, contraseñas, backups y observabilidad. Después vendrán DevOps, productividad, media, Hermes y publicación web controlada.

## Manos a la obra

Crea un fichero de inventario local para documentar decisiones:

```compare
# CMD
mkdir -p ~/homelab/docs
cat > ~/homelab/docs/inventario.md <<'EOF'
# Inventario homelab

- Servidor: Dell OptiPlex 3060 MT
- CPU: Intel i5-8500, 6 nucleos
- RAM: 32 GB
- Disco principal: 256 GB
- Disco secundario: 256 GB, salud peor, no critico
- Acceso remoto inicial: VPN primero
- Dominio: pendiente de configurar para DNS/HTTPS
EOF
sed -n '1,12p' ~/homelab/docs/inventario.md
# OUT
# Inventario homelab

- Servidor: Dell OptiPlex 3060 MT
- CPU: Intel i5-8500, 6 nucleos
- RAM: 32 GB
...
```

## Flags y variantes

| Elemento | Para qué sirve |
| --- | --- |
| `~/homelab/docs` | Carpeta local para decisiones y bitácora |
| `inventario.md` | Fuente de verdad manual antes de automatizar |
| `vm-` | Prefijo sugerido para máquinas virtuales |
| `lxc-` | Prefijo sugerido para contenedores LXC |
| `svc-` | Prefijo sugerido para nombres DNS de servicios |

## Pruébalo tú

1. Crea `~/homelab/docs/inventario.md`.
2. Añade tus IPs reales, gateway, DNS actual y nombre del nodo Proxmox.
3. Decide un rango para servicios internos, por ejemplo `192.168.1.40-192.168.1.80`.
4. Separa tres listas: MVP, después y futuro con discos de 8 TB.
5. Marca la checklist de esta lección cuando esté documentado.

## Errores comunes

- **Empezar por instalar servicios**: sin inventario acabarás duplicando IPs, nombres y discos.
- **Tratar el segundo disco como fiable**: úsalo solo para datos prescindibles o copias locales no críticas.
- **Diseñar como si ya existieran los discos de 8 TB**: prepara la migración, pero no dependas de ella para el MVP.

> Idea clave: el homelab empieza con límites claros; cada servicio debe justificar RAM, disco, exposición y mantenimiento.
