---
title: "Dominio, HTTPS y exposición pública"
slug: "dominio-https-exposicion"
order: 1
summary: "Pasar de servicios internos a publicación selectiva con Traefik y medidas previas."
checklist:
  - id: dominio-dns
    label: "Configurar dominio y registros DNS necesarios."
  - id: checklist-publicacion
    label: "Completar checklist de backup, auth, logs y rollback antes de publicar."
  - id: primer-servicio-publico
    label: "Publicar solo un servicio de bajo riesgo y validar desde fuera."
---

# Dominio, HTTPS y exposición pública

La publicación pública es una fase posterior. Antes debes tener VPN, DNS interno, HTTPS, identidad, backups y observabilidad funcionando.

## Teoría

Checklist antes de exponer:

| Requisito | Motivo |
| --- | --- |
| Dominio y DNS claros | Evita rutas improvisadas |
| HTTPS automático | Cifrado y renovación |
| Autenticación | No publicar paneles sin control |
| Backups probados | Poder recuperar si algo sale mal |
| Logs y alertas | Saber si hay ataques o caídas |
| Rollback | Volver atrás rápido |

Empieza por un servicio no crítico, por ejemplo documentación pública o portfolio.

## Manos a la obra

Comprueba DNS y certificado desde tu equipo:

```compare
# CMD
dig docs.tu-dominio.com
curl -I https://docs.tu-dominio.com
# OUT
docs.tu-dominio.com. <ttl> IN A <ip-publica-o-proxy>
HTTP/2 200
...
```

## Flags y variantes

| Opción | Para qué sirve |
| --- | --- |
| DNS-01 | Certificados wildcard sin abrir puerto 80 |
| HTTP-01 | Certificados por ruta pública HTTP |
| Cloudflare Tunnel | Publicar sin abrir puertos, con dependencia externa |
| CrowdSec | Detectar patrones de ataque |
| Forward auth | Proteger servicios con autenticación central |

## Pruébalo tú

1. Elige el primer servicio que publicarás.
2. Comprueba que tiene backup o que no contiene datos críticos.
3. Añade registro DNS.
4. Configura Traefik para ese host.
5. Valida desde una red externa, no desde tu LAN.

## Errores comunes

- **Publicar paneles internos**: Proxmox, Traefik dashboard y bases de datos no deben exponerse.
- **Abrir muchos servicios a la vez**: publica uno, observa, documenta y repite.
- **No probar renovación de certificados**: revisa logs de ACME.

> Idea clave: publicar es una decisión de riesgo; cada servicio expuesto debe pasar checklist.
