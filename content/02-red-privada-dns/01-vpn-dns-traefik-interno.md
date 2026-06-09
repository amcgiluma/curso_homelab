---
title: "VPN primero, DNS interno y Traefik"
slug: "vpn-dns-traefik-interno"
order: 1
summary: "Montar el acceso privado inicial y preparar nombres HTTPS internos antes de exponer nada."
checklist:
  - id: tailscale-proxmox
    label: "Instalar y validar VPN en un nodo de administración o VM de red."
  - id: dns-interno
    label: "Definir dominio interno y resolver al menos un servicio por nombre."
  - id: traefik-plan
    label: "Reservar una VM o stack para Traefik interno con certificados."
---

# VPN primero, DNS interno y Traefik

El primer acceso remoto debe ser privado. Publicar servicios en internet vendrá después, cuando DNS, identidad, backups y observabilidad ya estén controlados.

## Teoría

El modelo inicial queda así:

| Capa | Decisión |
| --- | --- |
| Acceso remoto | Tailscale como opción inicial sencilla |
| DNS interno | AdGuard Home o equivalente |
| HTTPS interno | Traefik con certificados válidos cuando el dominio esté listo |
| Exposición pública | Solo servicios concretos en una fase posterior |

Con este enfoque puedes usar nombres limpios como `vault.tu-dominio.com` o `git.tu-dominio.com` aunque el servicio solo sea accesible por VPN.

## Manos a la obra

En una VM Linux de red, valida Tailscale y resolución DNS básica:

```compare
# CMD
tailscale status
tailscale ip -4
dig proxmox.home.arpa
dig vault.home.arpa
# OUT
100.x.y.z  <hostname>  <usuario>  linux  -
100.x.y.z
...
```

Si todavía no tienes DNS interno, crea primero la tabla de nombres antes de tocar Traefik.

## Flags y variantes

| Opción | Para qué sirve |
| --- | --- |
| `tailscale up` | Enlaza el nodo a tu tailnet |
| `tailscale status` | Muestra nodos conectados |
| `dig <nombre>` | Comprueba resolución DNS |
| `home.arpa` | Dominio reservado para redes domésticas |
| DNS-01 | Permite certificados sin abrir puertos HTTP |
| Traefik Docker provider | Descubre servicios publicados por labels |

## Pruébalo tú

1. Elige un dominio interno provisional, por ejemplo `home.arpa`.
2. Crea una tabla con `proxmox`, `dns`, `traefik`, `vault` y `auth`.
3. Instala Tailscale en el nodo que usarás para entrar al homelab.
4. Comprueba `tailscale status` desde tu portátil.
5. Resuelve un nombre interno con `dig`.

## Errores comunes

- **Publicar Traefik antes de tener VPN**: aumenta superficie de ataque sin necesidad.
- **Mezclar DNS local y público sin documentar**: define qué nombres son internos y cuáles se publicarán.
- **Usar IPs en todos los servicios**: DNS interno reduce errores y prepara HTTPS.

> Idea clave: primero acceso privado y nombres internos; después, publicación pública selectiva.
