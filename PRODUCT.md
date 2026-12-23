# MAMBA Sunset Club

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas que exploran las próximas fechas de MAMBA, eligen un evento y reservan una mesa. El equipo utiliza un panel para gestionar eventos, reservas, invitados y accesos.

## Product Purpose

Presentar eventos y permitir que visitantes inicien una reserva de mesa; demostrar el flujo de operación de un sunset club.

## Operating Context

La portada muestra carteles de eventos y ubicación. El flujo de reserva incluye selección de evento, mapa de mesas, datos, invitados y una simulación de pago QR; el panel incluye gestión de eventos, reservas, listas de invitados, invitaciones, asistencia y datos financieros ilustrativos.

## Capabilities and Constraints

- Esta versión es una demo local: reservas, invitaciones, asistencias y datos financieros no son operaciones reales y se almacenan en el navegador.
- Las invitaciones QR de invitados están disponibles tras confirmar la lista.
- El panel incluye una pantalla de acceso de demostración con campos opcionales de usuario y contraseña: se puede entrar sin escribir nada. No es autenticación segura ni protege los datos locales.
- Las reservas de muestra usan titulares e invitados genéricos; las reservas propias conservan sus datos.
- Desde Reservas se puede cancelar una reserva o moverla con el mapa 3D, respetando ocupación y capacidad. El cambio invalida invitaciones previas y requiere reconfirmar la lista.
- Conservar la estructura reconocible de header, cards de eventos y mapa de ubicación. Se pueden renovar textos de presentación sin inventar hechos.

## Brand Commitments

MAMBA Sunset Club y sus carteles de muestra. La portada utiliza arte de póster de club con fondos abstractos, color intenso y grano, según las referencias compartidas.

## Evidence on Hand

Carteles en `public/events/`, marca en `public/mamba-mark.png` y experiencias de muestra en `src/App.vue`. Las antiguas imágenes de Instagram permanecen como recursos, pero esa sección ya no se muestra. No hay evidencia de pagos reales ni de disponibilidad pública en vivo.

## Product Principles

- Los carteles y las fechas conducen a la elección de evento y reserva.
- La demo debe identificar con claridad lo que es ilustrativo.
- El rediseño visual nunca debe hacer pasar un pago o una confirmación local por una transacción real.
