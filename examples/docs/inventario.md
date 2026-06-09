# Inventario homelab

- Servidor: Dell OptiPlex 3060 MT
- CPU: Intel i5-8500, 6 nucleos
- RAM: 32 GB
- Disco principal: 256 GB
- Disco secundario: 256 GB, salud peor, uso no critico
- Acceso remoto inicial: VPN primero
- Publicacion web: fase posterior y solo servicios seleccionados

## Convenciones

| Elemento | Convencion |
| --- | --- |
| VM | `vm-<funcion>-NN` |
| LXC | `lxc-<funcion>-NN` |
| DNS interno | `<servicio>.home.arpa` |
| Stack Compose | `/opt/stacks/<servicio>` |
