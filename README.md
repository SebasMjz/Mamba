# MAMBA · Sunset Club (demo)

Landing y panel de control maquetados en Vue 3 + Vite, preparados para publicar en Vercel. Incluye el mapa 3D original de Three.js integrado en el flujo de reservas.

## Iniciar

```bash
npm install
npm run dev
```

Abre la URL que indique Vite. Para comprobar el paquete de producción: `npm run build` y `npm run preview`.

## Recorrido

1. Landing → Eventos → elegir evento.
2. Mapa 3D → seleccionar mesa disponible para ese evento. Hay tres tipos: clásica (10 personas), preferencial (15) y VIP (20).
3. Datos del titular → relacionador opcional → lista de invitados (ahora o después) → pantalla de pago QR **ficticio** → reserva local confirmada.
4. Panel demo → acceso con usuario y contraseña opcionales (se puede entrar con ambos vacíos) → resumen, eventos, relacionadores y reservas por evento. Al confirmar por separado la lista de invitados se habilita un QR por persona.

La portada usa la marca MAMBA, arte térmico y tipografía de cartel. El carrusel y la cartelera muestran como **próximos eventos ficticios** los carteles de **Whoville in Mamba**, **Mamba 2026 Wrapped** y **Jota Narbaja**. Las fechas ilustrativas son futuras y **no coinciden con las impresas en los carteles originales**. Un cartel lateral del carrusel se centra al tocarlo; solo el cartel central abre el evento. El evento agotado lleva cintas «SOLD OUT» en los carteles y el mapa; este cierra su reserva. Las tapas turquesas son mesas disponibles, las rosas ocupadas y las amarillas seleccionadas. Desde **Panel → Eventos** se puede cambiar el estado y subir carteles. La landing incluye portada/carrusel, eventos y ubicación. En móvil, la ubicación ofrece un enlace directo a Google Maps en vez del mapa incrustado.

El panel tiene vistas de eventos en tarjetas/lista, una pantalla independiente para crear y otra para editar un evento (incluidos precios, publicación y sold out), reservas con registros de muestra, invitados, invitaciones QR con el logo de MAMBA, asistencia por evento, lista negra de números de WhatsApp y estadísticas financieras. La lista de eventos ofrece acciones tras un botón de tres puntos; las tarjetas no modifican datos directamente. Relacionadores muestra la lista antes del formulario «Nuevo rela», que solicita nombre y WhatsApp. Reservas y asistencia empiezan seleccionando el evento; después las listas y los QR se agrupan por mesa en acordeones con búsqueda por mesa o titular. En el flujo local la reserva se marca como confirmada, y la lista de invitados se confirma por separado para habilitar sus QR. Se incluyen nueve reservas (tres para cada evento), cinco ingresos y cuatro números bloqueados ilustrativos; los ejemplos nuevos se agregan una sola vez sin sustituir mesas existentes. Lista negra muestra primero los registros y abre una pantalla separada para agregar un bloqueo. Finanzas compara montos de reserva, costos editables, márgenes estimados, alcance de relacionadores, ocupación y asistencia. **No son ingresos ni gastos verificados**. La asistencia acepta el enlace QR generado para una reserva y una lista confirmadas mediante cámara (cuando el navegador ofrece `BarcodeDetector` y acceso a cámara en HTTPS/localhost) o lector USB que escribe el código y envía Enter. Se comprueba la reserva, el evento, el invitado, los números bloqueados y los duplicados **solo en el almacenamiento local del navegador**. Los QR y registros de asistencia no se sincronizan entre dispositivos ni tienen autenticación de servidor; el QR bancario sigue siendo decorativo y no realiza cobros.

Las antiguas imágenes de Instagram permanecen en `public/instagram/`, pero esa sección y su editor ya no aparecen en la interfaz.

Los datos de eventos, imágenes cargadas, relacionadores y reservas se guardan en `localStorage` **solo en el navegador actual**. Desde el panel se puede cancelar una reserva o moverla con el mapa 3D, respetando ocupación y capacidad. Al moverla se invalida su lista confirmada para que las invitaciones se vuelvan a generar. Las reservas de muestra usan nombres genéricos. Las imágenes cargadas desde el panel no se publican para los demás visitantes de Vercel: para ello hay que añadir los carteles al proyecto o integrar almacenamiento/backend. Las invitaciones QR contienen los datos mínimos para abrir su vista de muestra en otro dispositivo, pero **no autentican ni controlan accesos**. El acceso al panel es solo una pantalla demo sin validación: **no protege los datos**. No existe backend, consulta global de disponibilidad, pasarela bancaria, cobros, ni envío de mensajes. **No escanear el QR decorativo del pago ni efectuar pagos reales.** Para llevarlo a producción se necesitan API/base de datos, autenticación, prevención de reservas simultáneas, proveedor de pagos y validación segura de invitaciones.

## Vercel

Importa esta carpeta como proyecto Vite. `npm run build` genera `dist/`; el archivo `vercel.json` resuelve la ruta de la aplicación y conserva `public/map.html`. El mapa carga Three.js desde un CDN público, por lo que necesita conexión a Internet.

El código HTML del mapa reside en `map.html` y se compila junto con la página principal usando Three.js local; el modelo GLB original está en `public/mamba_escenario_3d.glb`. Los antiguos `reservas_demo.js` y `reservas_demo.css` son el prototipo anterior y ya no se cargan.
