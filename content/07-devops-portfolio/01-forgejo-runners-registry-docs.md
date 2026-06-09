---
title: "Forgejo, runners, registry y documentación"
slug: "forgejo-runners-registry-docs"
order: 1
summary: "Crear una zona DevOps que sirva para aprender y enseñar proyectos reales."
checklist:
  - id: git-service
    label: "Elegir Forgejo o Gitea y reservar DNS interno."
  - id: ci-runner
    label: "Planificar runner aislado para pruebas y builds."
  - id: docs-portfolio
    label: "Crear un repositorio de documentacion del homelab."
---

# Forgejo, runners, registry y documentación

Esta fase convierte el homelab en una herramienta profesional. La idea es poder enseñar repos, despliegues, pipelines y documentación de decisiones reales.

## Teoría

Piezas recomendadas:

| Servicio | Uso |
| --- | --- |
| Forgejo o Gitea | Repositorios internos |
| Runner | CI para pruebas y builds |
| Registry | Imágenes Docker propias |
| Docs | Bitácora técnica y portfolio |
| Traefik | HTTPS y rutas internas |

Empieza con repos y documentación. Añade runners cuando sepas aislarlos, porque ejecutan código y consumen recursos.

## Manos a la obra

Reserva nombres y comprueba DNS:

```compare
# CMD
dig git.home.arpa
dig registry.home.arpa
dig docs.home.arpa
# OUT
...
git.home.arpa.      <ttl> IN A <ip-traefik>
registry.home.arpa. <ttl> IN A <ip-traefik>
docs.home.arpa.     <ttl> IN A <ip-traefik>
```

## Flags y variantes

| Opción | Para qué sirve |
| --- | --- |
| Forgejo | Fork comunitario ligero de Gitea |
| Gitea | Git self-hosted muy usado |
| Docker registry | Publicar imágenes internas |
| Runner separado | Reduce riesgo si un job falla o consume recursos |
| Docs versionadas | Portfolio técnico y memoria operativa |

## Pruébalo tú

1. Elige Forgejo o Gitea.
2. Reserva DNS interno `git`.
3. Crea un repo `homelab-docs`.
4. Sube `inventario.md` sin secretos.
5. Diseña el runner, pero no lo conectes hasta entender permisos.

## Errores comunes

- **Ejecutar runners en la misma VM crítica sin límites**: pueden saturar CPU/RAM.
- **Subir inventarios con secretos**: separa documentación pública, privada y cifrada.
- **Montar registry antes de necesitarlo**: añade piezas cuando tengan uso real.

> Idea clave: el homelab también es portfolio si documentas decisiones, despliegues y recuperación.
