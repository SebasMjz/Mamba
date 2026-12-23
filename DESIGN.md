# MAMBA · dirección visual de la portada

## Alcance

La portada pública utiliza el sistema **Club Print** y ya no incluye la galería de Instagram. Las pantallas de reserva mantienen su diseño y el panel se refina como superficie operativa en `src/admin-sunset.css`. El sistema de portada se implementa en `src/club-print.css`, importado al final de `src/main.js`.

## Material y color

La referencia es un póster de música impreso: fondo casi negro `#090810`, arte térmico violeta–azul–magenta–coral, textura de película y detalles ácidos `#dafa81`. El blanco es `#faf8fc`; el texto secundario sobre fondo oscuro se mantiene claro (`#ede5f0`). El color ácido identifica la acción principal, no se usa como texto largo.

Los fondos `public/mamba-thermal-hero.webp` y `public/mamba-thermal-gallery.webp` son recursos originales generados por el proyecto, no imágenes tomadas de las referencias. Su código fuente, semillas y receta de compresión están en `scripts/make-club-prints.mjs` (`node scripts/make-club-prints.mjs`, con ImageMagick disponible). El generador de imágenes externo falló por credenciales; ningún recurso externo generado se incorporó.

## Tipo, superficies y ritmo

- Titulares, nombres de eventos, marca y cintas de la portada: Bungee autohospedada; palabras clave en Shrikhand, para un contraste más expresivo. Ambas tienen licencia OFL en `public/fonts/`. El titular principal dice «El mejor Sunset de Bolivia» y se acerca al encabezado en móvil. Texto y controles: Barlow (400/700). El mapa, la reserva y los títulos del panel usan Bricolage Grotesque con una escala operativa legible.
- Contenido: carteles y fotos actuales; fondos abstractos detrás de ellos, nunca encima.
- Cards de eventos: soporte negro, un marco fino, datos y CTA reconocibles.
- Header, mazo de carteles, grid de eventos y mapa conservan sus posiciones funcionales. El hero usa arte térmico; Eventos cambia a papel blanco/plateado granulado y Ubicación a papel naranja claro. Cintas tipográficas separan los capítulos sin prometer horarios de cierre.
- Las cintas avanzan de forma continua con dos bloques idénticos para cerrar el bucle sin salto; solo corren mientras son visibles y la pestaña está activa. Iconos Lucide negros de música, atardecer y copas sustituyen los emojis en la portada. Los estados hover y foco marcan la pieza activa; `prefers-reduced-motion` detiene las cintas y elimina las transiciones de desplazamiento no esenciales.
- El evento agotado usa tres cintas SOLD OUT cruzadas tanto sobre los carteles de la portada (cards y carrusel) como sobre el mapa; sustituyen al sello central sin ocultar por completo las imágenes. En el carrusel, tocar un cartel lateral lo centra; solo el cartel principal abre el evento al volver a tocarlo.

## Fondo del flujo de reserva

El mapa de selección y los cuatro pasos de reserva comparten el papel blanco/plateado granulado de la sección Eventos (`--silver-paper` en `src/club-print.css`). Titulares oscuros, acentos violeta tinta y tarjetas blancas mantienen legibilidad. El mapa 3D y su lógica quedan intactos; las superficies e iconos claros se ajustan a la nueva base. El panel de operaciones no adopta este fondo. Su login mantiene campos de usuario y contraseña opcionales: permite entrar sin escribir nada y no es seguridad real. Las reservas de muestra usan nombres genéricos, sin cambiar reservas propias. En Reservas, el mapa 3D del panel permite seleccionar una nueva mesa libre; al guardar se actualizan mesa, capacidad y precio ilustrativo, y se invalidan invitaciones previas hasta reconfirmar la lista. No se permite mover ni cancelar una reserva que ya tiene ingresos registrados.

En la vista de reservas por evento, cada fila agrupa titular, estado y datos de la mesa a la izquierda, con acciones reunidas a la derecha; en pantallas estrechas las acciones pasan debajo de los datos. La búsqueda y pestañas usan tamaños legibles para operar.

En móvil, el pago ilustrativo muestra QR decorativo y monto en una fila compacta, sin ocultar el aviso de que no se cobra dinero. La ubicación reemplaza el iframe de mapas —que puede cargar incompleto en teléfonos— por una tarjeta con enlace explícito a Google Maps; en escritorio se conserva el mapa incrustado.

## Conservación

Las fechas, ocupaciones y pagos son ilustrativos. No presentar el QR de pago como escaneable ni prometer disponibilidad real. Al trabajar en el panel, usar una dirección operativa legible en vez de aplicar a ciegas las texturas de la portada.
