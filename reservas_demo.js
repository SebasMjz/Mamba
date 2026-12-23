/* MAMBA: maqueta de reservas. No guarda datos, crea reservas ni procesa pagos. */
(() => {
  const steps = ['Mesa', 'Datos', 'Resumen', 'QR demo', 'Vista final'];
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let table = { id: '8', kind: 'Mesa numerada', zone: 'Zona principal' };
  let step = 0;
  let previousOverflow = '';
  const launch = document.createElement('button');
  launch.type = 'button'; launch.className = 'mamba-demo-launch';
  launch.innerHTML = '<span class="mamba-demo-launch-icon" aria-hidden="true">◇</span><span>Ver reserva demo<small>Selecciona una mesa en el mapa</small></span>';
  const overlay = document.createElement('div');
  overlay.className = 'mamba-demo-overlay'; overlay.hidden = true;
  overlay.innerHTML = '<section class="mamba-demo-modal" role="dialog" aria-modal="true" aria-labelledby="mamba-demo-title"><header class="mamba-demo-header"><div><div class="mamba-demo-overline">MAMBA · SUNSET CLUB</div><h2 id="mamba-demo-title">Reserva de mesa</h2><p>Vista conceptual del recorrido de reserva y pago QR</p></div><button class="mamba-demo-close" type="button" aria-label="Cerrar demo">×</button></header><div class="mamba-demo-body"><aside class="mamba-demo-sidebar"></aside><div class="mamba-demo-content"></div></div></section>';
  document.body.append(launch, overlay);
  const sidebar = overlay.querySelector('.mamba-demo-sidebar');
  const content = overlay.querySelector('.mamba-demo-content');
  const qrBlocks = '<i></i>'.repeat(81);
  function buttons(label = 'Continuar') {
    return `<div class="mamba-demo-actions"><button class="mamba-demo-action" data-demo-back type="button" ${step === 0 ? 'disabled' : ''}>← Volver</button><button class="mamba-demo-action primary" data-demo-next type="button">${label}</button></div>`;
  }
  function render() {
    sidebar.innerHTML = steps.map((name, index) => `<div class="mamba-demo-step ${index === step ? 'current' : index < step ? 'done' : ''}"><span>${index < step ? '✓' : index + 1}</span>${safe(name)}</div>`).join('') + '<div class="mamba-demo-aside"><strong>Solo demostración</strong><p>Esta interfaz muestra la experiencia prevista. No confirma mesas, no guarda datos y no permite pagos reales.</p></div>';
    const id = safe(table.id), kind = safe(table.kind), zone = safe(table.zone);
    if (step === 0) content.innerHTML = `<h3>Tu mesa en MAMBA</h3><p class="mamba-demo-sub">La mesa seleccionada en el mapa aparece aquí antes de comenzar el recorrido.</p><div class="mamba-demo-table"><div class="mamba-demo-table-icon" aria-hidden="true">▣</div><div class="mamba-demo-table-info"><small>${kind}</small><strong>Mesa ${id}</strong><span>${zone}</span></div><span class="mamba-demo-pill">SELECCIONADA</span></div><div class="mamba-demo-grid"><div class="mamba-demo-info"><small>Evento</small><b>MAMBA Sunset Club</b></div><div class="mamba-demo-info"><small>Estado</small><b>Ejemplo visual</b></div></div>${buttons('Ver datos →')}`;
    if (step === 1) content.innerHTML = `<h3>Datos del visitante</h3><p class="mamba-demo-sub">Campos de muestra para visualizar cómo se vería el formulario. Nada de lo escrito se envía o se conserva.</p><div class="mamba-demo-grid"><label class="mamba-demo-field">Nombre completo<input autocomplete="off" placeholder="Ej.: Andrea López"></label><label class="mamba-demo-field">WhatsApp<input autocomplete="off" inputmode="tel" placeholder="Ej.: 70000000"></label><label class="mamba-demo-field">Fecha del evento<input type="text" placeholder="Seleccionar fecha" aria-label="Fecha del evento de muestra"></label><label class="mamba-demo-field">Número de personas<input type="text" inputmode="numeric" placeholder="Ej.: 4"></label></div><div class="mamba-demo-grid"><div class="mamba-demo-info"><small>Mesa</small><b>${id} · ${kind}</b></div><div class="mamba-demo-info"><small>Zona</small><b>${zone}</b></div></div>${buttons('Ver resumen →')}`;
    if (step === 2) content.innerHTML = `<h3>Resumen de ejemplo</h3><p class="mamba-demo-sub">Una vista previa del pedido antes de mostrar el pago. El importe es ilustrativo.</p><div class="mamba-demo-summary"><div><span>Espacio</span><b>MAMBA Sunset Club</b></div><div><span>Mesa seleccionada</span><b>${id}</b></div><div><span>Tipo y zona</span><b>${kind} · ${zone}</b></div><div><span>Monto de muestra</span><b>Bs 250</b></div></div><p class="mamba-demo-footnote">El precio real y la disponibilidad se definirían en una etapa posterior.</p>${buttons('Ver QR de muestra →')}`;
    if (step === 3) content.innerHTML = `<h3>Pago por QR · demostración</h3><p class="mamba-demo-sub">Así se presentaría el pago QR en el sistema futuro. Este patrón no es un QR bancario y no debe escanearse.</p><div class="mamba-demo-summary"><div><span>Mesa ${id}</span><b>Bs 250 · importe ilustrativo</b></div></div><div class="mamba-demo-qr-area"><div class="mamba-demo-qr" aria-label="Imagen decorativa de QR no escaneable">${qrBlocks}</div><div><strong>QR ficticio · no pagar</strong><p>No existe una cuenta de destino ni una transacción. El sistema no verifica pagos ni registra reservas.</p></div></div>${buttons('Ver pantalla final →')}`;
    if (step === 4) content.innerHTML = `<h3>Pantalla final de la demo</h3><p class="mamba-demo-sub">Ejemplo de cómo terminaría el recorrido después de un pago real en una versión futura.</p><div class="mamba-demo-success"><div class="mamba-demo-success-icon" aria-hidden="true">✓</div><h3>Mesa ${id} · vista previa</h3><p>Recorrido completado en la maqueta. No se creó ninguna reserva y no se realizó ningún cobro.</p></div><div class="mamba-demo-actions"><button class="mamba-demo-action" data-demo-back type="button">← Volver</button><button class="mamba-demo-action primary" data-demo-close type="button">Cerrar demo</button></div>`;
    content.scrollTop = 0;
  }
  function open(nextTable) { if (nextTable) setTable(nextTable); step = 0; render(); previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; overlay.hidden = false; overlay.querySelector('.mamba-demo-close').focus(); }
  function close() { overlay.hidden = true; document.body.style.overflow = previousOverflow; launch.focus(); }
  function setTable(nextTable) { if (!nextTable?.id) return; table = {id:String(nextTable.id),kind:String(nextTable.kind || 'Mesa'),zone:String(nextTable.zone || 'Zona principal')}; launch.querySelector('small').textContent = `Mesa ${table.id} seleccionada`; if (!overlay.hidden && step === 0) render(); }
  launch.addEventListener('click', () => open());
  overlay.addEventListener('click', event => { if (event.target === overlay || event.target.closest('.mamba-demo-close,[data-demo-close]')) close(); else if (event.target.closest('[data-demo-next]')) { step = Math.min(step + 1, 4); render(); } else if (event.target.closest('[data-demo-back]')) { step = Math.max(step - 1, 0); render(); } });
  document.addEventListener('keydown', event => { if (!overlay.hidden && event.key === 'Escape') close(); });
  window.addEventListener('mamba:mesa-seleccionada', event => setTable(event.detail));
  window.MambaDemo = { open, close, setTable };
})();
