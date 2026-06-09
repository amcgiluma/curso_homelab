---
title: "Nextcloud, media y descargas sin quemar el storage"
slug: "nextcloud-media-descargas"
order: 1
summary: "Preparar servicios personales y media como fase limitada hasta tener discos de 8 TB."
checklist:
  - id: datos-importantes
    label: "Separar datos importantes de descargas y media prescindible."
  - id: nextcloud-pospuesto
    label: "Decidir si Nextcloud espera a discos grandes o se prueba con datos no criticos."
  - id: media-no-critica
    label: "Ubicar Jellyfin/Arr/qBittorrent solo en storage prescindible."
---

# Nextcloud, media y descargas sin quemar el storage

Nextcloud y media son útiles, pero con discos de 256 GB no deben dirigir el diseño. Esta fase prepara el camino sin comprometer datos importantes.

## Teoría

Clasifica antes de desplegar:

| Tipo de dato | Tratamiento |
| --- | --- |
| Documentos personales | Backup externo obligatorio |
| Fotos y archivos únicos | Esperar a storage fiable o backup robusto |
| Descargas | Segundo disco, prescindibles |
| Media reproducible | Segundo disco o discos futuros |
| Configuración de servicios | Versionada y respaldada |

Nextcloud serio tiene sentido cuando puedas darle almacenamiento fiable y backups probados.

## Manos a la obra

Calcula espacio disponible:

```compare
# CMD
df -h
du -sh /var/lib/docker 2>/dev/null || true
docker system df 2>/dev/null || true
# OUT
Filesystem      Size  Used Avail Use% Mounted on
...
TYPE            TOTAL     ACTIVE    SIZE      RECLAIMABLE
Images          <n>       <n>       <size>    <size>
```

## Flags y variantes

| Comando / opción | Para qué sirve |
| --- | --- |
| `df -h` | Espacio por filesystem |
| `du -sh` | Tamaño de una carpeta |
| `docker system df` | Uso de disco de Docker |
| `Nextcloud` | Archivos, calendario y contactos |
| `Jellyfin` | Biblioteca media |
| `qBittorrent` | Descargas, siempre aislado y con límites |

## Pruébalo tú

1. Mide espacio libre real.
2. Decide qué datos no pueden perderse.
3. Si pruebas Nextcloud, usa datos de prueba.
4. Si montas media, ubícala en el disco no crítico.
5. Documenta la migración futura a discos de 8 TB.

## Errores comunes

- **Meter fotos únicas sin backup externo**: no lo hagas.
- **Dejar descargas llenar el disco principal**: puede tumbar VMs críticas.
- **Confundir prueba con servicio definitivo**: etiqueta claramente lo temporal.

> Idea clave: productividad y media llegan después de storage y backups, no antes.
