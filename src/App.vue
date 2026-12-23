<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import QRCode from 'qrcode'
import {
  ArrowDownRight, ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, Clock3, CreditCard, Download, ExternalLink,
  ImagePlus, LayoutDashboard, MapPin, Menu, MoreHorizontal, Plus, QrCode, Search,
  Sparkles, Ticket, Trash2, Users, Wine, X, Camera, ScanLine, Ban, List, LayoutGrid,
  Headphones, Music2, Sunset, Martini
} from 'lucide-vue-next'

const STORAGE = 'mamba-sunset-demo-v1'
const MAPS_URL = 'https://maps.app.goo.gl/cWNLfUYRmRk68oTo6'
const futureDate = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}
const defaults = {
  events: [
    { id: 'evt-1', name: 'Whoville in Mamba', date: futureDate(12), time: '16:00', subtitle: 'Una noche de temporada para compartir.', status: 'Publicado', poster: '/events/whoville.png', prices: { clasica: 450, preferencial: 750, vip: 1200 }, costs: 1100, color: 'orange' },
    { id: 'evt-2', name: 'Mamba 2026 Wrapped', date: futureDate(19), time: '16:00', subtitle: 'Los sonidos que nos acompañaron.', status: 'Publicado', poster: '/events/wrapped.png', prices: { clasica: 500, preferencial: 850, vip: 1400 }, costs: 1000, color: 'gold' },
    { id: 'evt-3', name: 'Jota Narbaja', date: futureDate(26), time: '16:00', subtitle: 'Una tarde para recordar.', status: 'Publicado', soldOut: true, poster: '/events/jota-narbaja.png', prices: { clasica: 400, preferencial: 700, vip: 1100 }, costs: 300, color: 'purple' }
  ],
  reps: [{ id: 'rep-1', name: 'Valentina Rojas', phone: '+591 71100001', code: 'VALEN10' }, { id: 'rep-2', name: 'Mateo Vargas', phone: '+591 71100002', code: 'MATEO' }, { id: 'rep-3', name: 'Sofía Flores', phone: '+591 71100003', code: 'SOFIA' }],
  reservations: [
    { id: 'MB-MUESTRA-01', eventId: 'evt-1', table: { id: '2', zone: 'Zona principal', kind: 'Mesa numerada' }, name: 'Cliente demo 01', phone: '+591 70000001', email: '', repId: 'rep-1', price: 450, capacity: 10, guests: ['Cliente demo 01', 'Invitado demo 01-A', 'Invitado demo 01-B'], status: 'Confirmada', guestListConfirmed: true, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-02', eventId: 'evt-1', table: { id: 'B', zone: 'Zona A–H', kind: 'Mesa mediana' }, name: 'Cliente demo 02', phone: '+591 70000002', email: '', repId: 'rep-2', price: 750, capacity: 15, guests: ['Cliente demo 02', 'Invitado demo 02-A'], status: 'Confirmada', guestListConfirmed: false, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-03', eventId: 'evt-2', table: { id: '6', zone: 'Zona principal', kind: 'Mesa numerada' }, name: 'Cliente demo 03', phone: '+591 70000003', email: '', repId: 'rep-3', price: 500, capacity: 10, guests: ['Cliente demo 03', 'Invitado demo 03-A'], status: 'Confirmada', guestListConfirmed: true, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-04', eventId: 'evt-2', table: { id: 'C4', zone: 'Cabinas laterales', kind: 'Cabina grande' }, name: 'Cliente demo 04', phone: '+591 70000004', email: '', repId: '', price: 1400, capacity: 20, guests: ['Cliente demo 04'], status: 'Confirmada', guestListConfirmed: false, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-05', eventId: 'evt-1', table: { id: 'C3', zone: 'Cabinas laterales', kind: 'Cabina grande' }, name: 'Cliente demo 05', phone: '+591 70000005', email: '', repId: 'rep-1', price: 1200, capacity: 20, guests: ['Cliente demo 05', 'Invitado demo 05-A', 'Invitado demo 05-B'], status: 'Confirmada', guestListConfirmed: true, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-06', eventId: 'evt-3', table: { id: '11', zone: 'Zona principal', kind: 'Mesa numerada' }, name: 'Cliente demo 06', phone: '+591 70000006', email: '', repId: '', price: 400, capacity: 10, guests: ['Cliente demo 06', 'Invitado demo 06-A'], status: 'Confirmada', guestListConfirmed: false, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-07', eventId: 'evt-2', table: { id: 'D', zone: 'Zona A–H', kind: 'Mesa mediana' }, name: 'Cliente demo 07', phone: '+591 70000007', email: '', repId: 'rep-2', price: 850, capacity: 15, guests: ['Cliente demo 07', 'Invitado demo 07-A', 'Invitado demo 07-B'], status: 'Confirmada', guestListConfirmed: true, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-08', eventId: 'evt-3', table: { id: '15', zone: 'Zona principal', kind: 'Mesa numerada' }, name: 'Cliente demo 08', phone: '+591 70000008', email: '', repId: 'rep-3', price: 400, capacity: 10, guests: ['Cliente demo 08', 'Invitado demo 08-A', 'Invitado demo 08-B'], status: 'Confirmada', guestListConfirmed: true, created: new Date().toISOString(), sample: true },
    { id: 'MB-MUESTRA-09', eventId: 'evt-3', table: { id: 'C1', zone: 'Cabinas laterales', kind: 'Cabina grande' }, name: 'Cliente demo 09', phone: '+591 70000009', email: '', repId: 'rep-1', price: 1100, capacity: 20, guests: ['Cliente demo 09', 'Invitado demo 09-A'], status: 'Confirmada', guestListConfirmed: false, created: new Date().toISOString(), sample: true }
  ],
  blacklist: [
    { id: 'black-muestra-01', name: 'Bruno Salas', phone: '+591 79900001', eventId: '', reason: 'Revisión de acceso', sample: true },
    { id: 'black-muestra-02', name: 'Lara Torres', phone: '+591 79900002', eventId: 'evt-1', reason: 'Acceso restringido en esta fecha', sample: true },
    { id: 'black-muestra-03', name: 'Emilio Prado', phone: '+591 79900003', eventId: 'evt-2', reason: 'Revisión con el equipo', sample: true },
    { id: 'black-muestra-04', name: 'Nadia Solís', phone: '+591 79900004', eventId: '', reason: 'Acceso restringido', sample: true }
  ],
  attendance: [
    { reservationId: 'MB-MUESTRA-01', eventId: 'evt-1', index: 1, name: 'Invitado demo 01-A', tableId: '2', at: new Date().toISOString(), sample: true },
    { reservationId: 'MB-MUESTRA-05', eventId: 'evt-1', index: 0, name: 'Cliente demo 05', tableId: 'C3', at: new Date().toISOString(), sample: true },
    { reservationId: 'MB-MUESTRA-03', eventId: 'evt-2', index: 0, name: 'Cliente demo 03', tableId: '6', at: new Date().toISOString(), sample: true },
    { reservationId: 'MB-MUESTRA-07', eventId: 'evt-2', index: 1, name: 'Invitado demo 07-A', tableId: 'D', at: new Date().toISOString(), sample: true },
    { reservationId: 'MB-MUESTRA-08', eventId: 'evt-3', index: 0, name: 'Cliente demo 08', tableId: '15', at: new Date().toISOString(), sample: true }
  ],
  instagram: [
    { image: '/instagram/flashbacks-1.jpg', url: 'https://www.instagram.com/p/DhEzxD6myMi/?img_index=1' },
    { image: '/instagram/flashbacks-2.jpg', url: 'https://www.instagram.com/p/DhEyhRvG-cJ/?img_index=1' },
    { image: '/instagram/flashbacks-3.jpg', url: 'https://www.instagram.com/p/Dgtf2opm23w/?img_index=1' }
  ]
}
const legacySampleNames = {
  'MB-MUESTRA-01': ['Camila Vega', 'Lucía Ríos', 'Diego Salvatierra'],
  'MB-MUESTRA-02': ['Mateo Beltrán', 'Renata Gil'],
  'MB-MUESTRA-03': ['Valeria Cruz', 'Andrés Paredes'],
  'MB-MUESTRA-04': ['Nicolás Flores'],
  'MB-MUESTRA-05': ['Sofía Molina', 'Julián Ortiz', 'Marina Castro'],
  'MB-MUESTRA-06': ['Alex Rojas', 'Nora Pinto'],
  'MB-MUESTRA-07': ['Daniela Quiroga', 'Abril Soliz', 'Tomás Gil'],
  'MB-MUESTRA-08': ['Micaela Durán', 'Noelia Paz', 'Erick Suárez'],
  'MB-MUESTRA-09': ['Sebastián Leiva', 'Carla Méndez']
}
// Ocupación ilustrativa: las reservas reales de esta demo se suman por evento.
const demoOccupied = {
  'evt-1': ['1', '3', '7', '9', '12', '16', '18', '22', 'A', 'C', 'F', 'C2', 'I', 'M', 'R', 'EX1'],
  'evt-2': ['1', '2', '4', '5', '7', '8', '10', '12', '14', '16', '17', '19', '21', '23', 'A', 'B', 'D', 'E', 'G', 'C1', 'C3', 'J', 'K', 'O', 'P', 'S', 'T', 'EX2']
}
const DEMO_TABLE_COUNT = 55 // 25 numeradas + 8 sofás + 4 cabinas + 1 VIP + 17 altas del plano.
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE))
    if (saved && Array.isArray(saved.events) && Array.isArray(saved.reps) && Array.isArray(saved.reservations)) {
      if (!Array.isArray(saved.instagram)) saved.instagram = structuredClone(defaults.instagram)
      for (const rep of saved.reps) {
        const example = defaults.reps.find(item => item.id === rep.id)
        if (example && !rep.phone) rep.phone = example.phone
      }
      if (!Array.isArray(saved.blacklist)) saved.blacklist = []
      if (!Array.isArray(saved.attendance)) saved.attendance = []
      if (!saved.sampleBlacklistLoaded) {
        if (!saved.blacklist.length) saved.blacklist = structuredClone(defaults.blacklist)
        saved.sampleBlacklistLoaded = true
      }
      // Una sola carga de ejemplos, únicamente si aún no hay reservas propias.
      if (!saved.sampleReservationsLoaded) {
        if (!saved.reservations.length) saved.reservations = structuredClone(defaults.reservations)
        saved.sampleReservationsLoaded = true
      }
      if (saved.sampleReservationsVersion !== 2) {
        // Migrar los ejemplos a los tres eventos una sola vez, sin pisar mesas existentes.
        for (const sample of defaults.reservations) {
          const existing = saved.reservations.find(r => r.id === sample.id)
          if (!existing) {
            if (!saved.reservations.some(r => r.status !== 'Cancelada' && r.eventId === sample.eventId && String(r.table.id) === String(sample.table.id))) saved.reservations.push(structuredClone(sample))
          } else {
            if (existing.sample && existing.status === 'Pendiente') existing.status = 'Confirmada'
            if (existing.guestListConfirmed === undefined) existing.guestListConfirmed = sample.guestListConfirmed
          }
        }
        saved.sampleReservationsVersion = 2
      }
      if (!saved.sampleAttendanceLoaded) {
        if (!saved.attendance.length) saved.attendance = structuredClone(defaults.attendance.filter(entry =>
          saved.reservations.some(r => r.id === entry.reservationId && r.guestListConfirmed)))
        saved.sampleAttendanceLoaded = true
      }
      for (const r of saved.reservations) {
        if (!r.sample && r.guestListConfirmed === undefined) r.guestListConfirmed = r.status === 'Confirmada' && !!r.guests?.length
      }
      defaults.instagram.forEach((post, index) => {
        if (!saved.instagram[index]) saved.instagram[index] = { ...post }
        else if (!saved.instagram[index].image && !saved.instagram[index].url) saved.instagram[index] = { ...post }
      })
      saved.events = saved.events.filter(e => !(e.id?.startsWith('archive-demo-') && e.demo && !e.poster && !saved.reservations.some(r => r.eventId === e.id)))
      saved.events = saved.events.filter(e => !(e.id?.startsWith('archive-') && !saved.reservations.some(r => r.eventId === e.id) && ['/events/whoville.png', '/events/wrapped.png', '/events/jota-narbaja.png'].includes(e.poster)))
      for (const item of defaults.events) {
        const current = saved.events.find(e => e.id === item.id)
        const oldNames = { 'evt-1': 'Sunset Ritual', 'evt-2': 'Noches de Fuego', 'evt-3': 'Golden Hour Sessions' }
        if (!current) saved.events.push(structuredClone(item))
        else if (current.name === oldNames[item.id] && !current.poster) {
          Object.assign(current, { name: item.name, date: item.date, time: item.time, subtitle: item.subtitle, poster: item.poster, color: item.color, status: 'Publicado' })
        }
        if (current && item.id === 'evt-3' && current.soldOut === undefined) current.soldOut = true
        if (current && current.costs === undefined) current.costs = item.costs
      }
      for (const item of saved.events) if (item.costs === undefined) item.costs = null
      if (saved.sampleAttendanceVersion !== 2 && saved.attendance.some(a => a.sample)) {
        for (const entry of defaults.attendance) {
          if (!saved.attendance.some(a => a.reservationId === entry.reservationId && a.index === entry.index) &&
              saved.reservations.some(r => r.id === entry.reservationId && r.guestListConfirmed)) saved.attendance.push(structuredClone(entry))
        }
      }
      saved.sampleAttendanceVersion = 2
      if (saved.sampleNamesVersion !== 1) {
        // Actualizar solo los nombres originales de muestras; no tocar datos editados ni reservas propias.
        for (const r of saved.reservations) {
          const old = r.sample && legacySampleNames[r.id]
          const sample = old && defaults.reservations.find(item => item.id === r.id)
          if (!sample) continue
          if (r.name === old[0]) r.name = sample.name
          r.guests = (r.guests || []).map((name, index) => name === old[index] ? sample.guests[index] : name)
        }
        for (const entry of saved.attendance) {
          const old = entry.sample && legacySampleNames[entry.reservationId]
          const r = old && saved.reservations.find(item => item.id === entry.reservationId && item.sample)
          if (r && entry.name === old[entry.index] && r.guests[entry.index] !== old[entry.index]) entry.name = r.guests[entry.index]
        }
        saved.sampleNamesVersion = 1
      }
      return saved
    }
  } catch {}
  return { ...structuredClone(defaults), sampleReservationsLoaded: true, sampleReservationsVersion: 2, sampleAttendanceLoaded: true, sampleAttendanceVersion: 2, sampleBlacklistLoaded: true, sampleNamesVersion: 1 }
}
const store = reactive(load())
watch(store, () => { try { localStorage.setItem(STORAGE, JSON.stringify(store)) } catch {} }, { deep: true, immediate: true })

const page = ref('home')
const adminTab = ref('overview')
const adminUnlocked = ref(false)
const moveReservationId = ref(null)
const moveTable = ref(null)
const moveMapFrame = ref(null)
const moveMapReady = ref(false)
const cancelReservationId = ref(null)
const homeEventId = ref('evt-1')
const activeEventId = ref(null)
const selectedTable = ref(null)
const reservationStep = ref(0)
const guestMode = ref(null)
const inviteGuest = ref(null)
const inviteImage = ref('')
const mobileMenu = ref(false)
const search = ref('')
const financeFirstId = ref('evt-1')
const financeSecondId = ref('evt-2')
const eventView = ref('cards')
const eventMenuId = ref(null)
const editingEventId = ref(null)
const eventDraft = reactive({ name: '', date: '', time: '', subtitle: '', poster: '', status: 'Publicado', soldOut: false, prices: { clasica: 0, preferencial: 0, vip: 0 } })
const editingEvent = computed(() => store.events.find(item => item.id === editingEventId.value))
const reservationView = ref('reservations')
const tableSearch = ref('')
const openTableId = ref(null)
const reservationStage = ref('choose')
const adminEventFilter = ref('')
const blacklistName = ref('')
const blacklistPhone = ref('')
const blacklistReason = ref('')
const blacklistEventId = ref('')
const blacklistStage = ref('list')
const repStage = ref('list')
const attendanceEventId = ref('')
const attendanceStage = ref('choose')
const scanInput = ref('')
const cameraVideo = ref(null)
const cameraActive = ref(false)
const cameraError = ref('')
let cameraStream
let scanFrame
let scanBusy = false
const toast = ref('')
const mapFrame = ref(null)
const mapReady = ref(false)
const mapTableIds = ref([])
const detailsOpen = ref(true)
const deckPaused = ref(false)
let deckTimer
const form = reactive({ name: '', phone: '', email: '', repId: '', guests: [] })
const newEvent = reactive({ name: '', date: '', time: '17:00', subtitle: '', poster: '' })
const newRep = ref('')
const newRepPhone = ref('')
const error = ref('')
let toastTimer

const event = computed(() => store.events.find(e => e.id === activeEventId.value))
const upcomingEvents = computed(() => store.events.filter(e => e.status === 'Publicado').sort((a, b) => a.date.localeCompare(b.date)))
const homeEvent = computed(() => upcomingEvents.value.find(e => e.id === homeEventId.value) || upcomingEvents.value[0])
watch(homeEvent, value => { if (value) homeEventId.value = value.id })
const activeReservations = computed(() => store.reservations.filter(r => r.eventId === activeEventId.value && r.status !== 'Cancelada'))
const movingReservation = computed(() => store.reservations.find(r => r.id === moveReservationId.value))
const movingEvent = computed(() => store.events.find(e => e.id === movingReservation.value?.eventId))
const movingOccupiedIds = computed(() => movingEvent.value ? occupiedFor(movingEvent.value).map(String) : [])
const moveGuestsFit = computed(() => moveTable.value && (movingReservation.value?.guests || []).filter(Boolean).length <= capacity[typeOf(moveTable.value)])
const occupiedFor = (item) => item.soldOut
  ? mapTableIds.value
  : [...new Set([...(demoOccupied[item.id] || []), ...store.reservations.filter(r => r.eventId === item.id && r.status !== 'Cancelada').map(r => String(r.table.id))])]
const occupiedIds = computed(() => event.value ? occupiedFor(event.value) : [])
const occupancy = (item) => {
  const total = mapTableIds.value.length || DEMO_TABLE_COUNT
  const count = item.soldOut ? total : Math.min(occupiedFor(item).length, total)
  return { count, total, percent: Math.round(count / total * 100) }
}
const typeOf = (table) => {
  if (!table) return 'clasica'
  if (/^C[1-4]$/.test(String(table.id))) return 'vip'
  if (/^[A-H]$/.test(String(table.id)) || table.id === 'T1') return 'preferencial'
  return 'clasica'
}
const typeName = { clasica: 'Clásica', preferencial: 'Preferencial', vip: 'VIP' }
const capacity = { clasica: 10, preferencial: 15, vip: 20 }
const selectedType = computed(() => typeOf(selectedTable.value))
const selectedCapacity = computed(() => capacity[selectedType.value])
const selectedPrice = computed(() => event.value?.prices[selectedType.value] || 0)
const currency = n => `Bs ${Number(n || 0).toLocaleString('es-BO')}`
const dateText = date => {
  if (!date) return ''
  return new Date(`${date}T12:00:00`).toLocaleDateString('es-BO', { day: 'numeric', month: 'long', year: 'numeric' })
}
const dateShort = date => new Date(`${date}T12:00:00`).toLocaleDateString('es-BO', { day: 'numeric', month: 'short' })
const totalGuests = computed(() => store.reservations.reduce((n, r) => n + (r.guests?.filter(Boolean).length || 0), 0))
const revenue = computed(() => store.reservations.filter(r => r.status === 'Confirmada').reduce((n, r) => n + Number(r.price || 0), 0))
const financeStats = computed(() => store.events.map(item => {
  const reservations = store.reservations.filter(r => r.eventId === item.id && r.status !== 'Cancelada')
  const confirmed = reservations.filter(r => r.status === 'Confirmada')
  const amount = confirmed.reduce((sum, r) => sum + Number(r.price || 0), 0)
  return {
    event: item,
    amount,
    costs: item.costs === null || item.costs === '' || item.costs === undefined ? null : Math.max(0, Number(item.costs) || 0),
    profit: item.costs === null || item.costs === '' || item.costs === undefined ? null : amount - Math.max(0, Number(item.costs) || 0),
    reservations: reservations.length,
    confirmedLists: reservations.filter(r => r.guestListConfirmed).length,
    guests: reservations.reduce((sum, r) => sum + (r.guests || []).filter(Boolean).length, 0),
    entries: store.attendance.filter(a => a.eventId === item.id).length,
    average: confirmed.length ? Math.round(amount / confirmed.length) : 0,
    occupancy: occupancy(item).percent,
    samples: confirmed.filter(r => r.sample).length
  }
}))
const financeMaxAmount = computed(() => Math.max(1, ...financeStats.value.map(s => s.amount)))
const financeTotal = computed(() => financeStats.value.reduce((sum, s) => sum + s.amount, 0))
const financeFirst = computed(() => financeStats.value.find(s => s.event.id === financeFirstId.value))
const financeSecond = computed(() => financeStats.value.find(s => s.event.id === financeSecondId.value))
const mostProfitable = computed(() => financeStats.value.filter(s => s.profit !== null).slice().sort((a, b) => b.profit - a.profit))
const mostAttended = computed(() => financeStats.value.slice().sort((a, b) => b.entries - a.entries))
const topRelas = computed(() => store.reps.map(rep => {
  const reservations = store.reservations.filter(r => r.repId === rep.id && r.status !== 'Cancelada')
  return {
    rep, bookings: reservations.length,
    reach: reservations.reduce((sum, r) => sum + (r.guests || []).filter(Boolean).length, 0),
    attendance: store.attendance.filter(a => reservations.some(r => r.id === a.reservationId)).length
  }
}).sort((a, b) => b.reach - a.reach))
const missingSamples = computed(() => defaults.reservations.filter(sample =>
  !store.reservations.some(r => r.id === sample.id || (r.status !== 'Cancelada' && r.eventId === sample.eventId && String(r.table.id) === String(sample.table.id)))
))
const missingBlacklistSamples = computed(() => defaults.blacklist.filter(sample =>
  !store.blacklist.some(entry => entry.id === sample.id ||
    (String(entry.phone || '').replace(/\D/g, '').slice(-8) === sample.phone.replace(/\D/g, '').slice(-8) && (entry.eventId || '') === sample.eventId))
))
function loadBlacklistSamples() {
  const samples = missingBlacklistSamples.value
  for (const entry of samples) store.blacklist.push(structuredClone(entry))
  notify(samples.length ? `${samples.length} números de muestra agregados.` : 'Los ejemplos ya están cargados.')
}
function loadSampleData() {
  const samples = missingSamples.value
  for (const r of samples) store.reservations.push(structuredClone(r))
  for (const entry of defaults.attendance) {
    if (store.reservations.some(r => r.id === entry.reservationId && r.guestListConfirmed) &&
        !store.attendance.some(a => a.reservationId === entry.reservationId && a.index === entry.index)) store.attendance.push(structuredClone(entry))
  }
  notify(samples.length ? `${samples.length} reservas de muestra agregadas a sus eventos.` : 'Los ejemplos ya están cargados.')
}
const eventReservations = computed(() => store.reservations.filter(r => r.eventId === adminEventFilter.value))
const filteredReservations = computed(() => eventReservations.value.filter(r => {
  const q = search.value.toLowerCase().trim()
  return !q || [r.name, r.phone, r.table.id, store.events.find(e => e.id === r.eventId)?.name].some(v => String(v || '').toLowerCase().includes(q))
}))
const filteredGuests = computed(() => eventReservations.value.filter(r => r.status !== 'Cancelada')
  .flatMap(r => (r.guests || []).map((name, index) => ({ name: name.trim(), index, reservation: r })).filter(g => g.name))
)
const qrGuests = computed(() => filteredGuests.value.filter(g => g.reservation.status === 'Confirmada' && g.reservation.guestListConfirmed))
const tableGroups = computed(() => {
  const grouped = new Map()
  for (const r of eventReservations.value.filter(r => r.status !== 'Cancelada')) {
    const id = String(r.table.id)
    if (!grouped.has(id)) grouped.set(id, [])
    grouped.get(id).push(r)
  }
  return [...grouped].map(([id, reservations]) => ({ id, reservations }))
})
const visibleTableGroups = computed(() => {
  const query = tableSearch.value.trim().toLocaleLowerCase('es')
  return query ? tableGroups.value.filter(group =>
    group.id.toLocaleLowerCase('es').includes(query) ||
    group.reservations.some(r => r.name.toLocaleLowerCase('es').includes(query))
  ) : tableGroups.value
})
const attendanceEntries = computed(() => store.attendance.filter(entry => !attendanceEventId.value || entry.eventId === attendanceEventId.value).slice().reverse())
const currentGuestReservation = computed(() => store.reservations.find(r => r.id === guestMode.value))
const inviteReservation = computed(() => store.reservations.find(r => r.id === inviteGuest.value?.reservationId))
const publicInvite = computed(() => {
  const params = new URLSearchParams(location.search)
  if (!params.has('invite')) return null
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(params.get('invite')))))
    return typeof data.guest === 'string' && typeof data.eventName === 'string' && typeof data.tableId === 'string'
      ? { guest: data.guest, event: { name: data.eventName, date: data.date }, reservation: { table: { id: data.tableId } } }
      : { missing: true }
  } catch { return { missing: true } }
})

function notify(message) {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.value = '', 3600)
}
function navigate(destination) {
  if (destination !== 'admin') stopCamera()
  page.value = destination === 'admin' && !adminUnlocked.value ? 'login' : destination
  mobileMenu.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function openEvent(id) {
  activeEventId.value = id
  selectedTable.value = null
  mapReady.value = false
  detailsOpen.value = true
  reservationStep.value = 0
  Object.assign(form, { name: '', phone: '', email: '', repId: '', guests: [] })
  error.value = ''
  navigate('map')
}
function handleMapMessage(e) {
  if (e.origin !== location.origin) return
  if (e.source === moveMapFrame.value?.contentWindow) {
    if (e.data?.type === 'mamba:map-ready') {
      moveMapReady.value = true
      sendMoveAvailability()
    }
    if (e.data?.type === 'mamba:table') moveTable.value = e.data.table
    return
  }
  if (e.source !== mapFrame.value?.contentWindow) return
  if (e.data?.type === 'mamba:map-ready') {
    mapTableIds.value = Array.isArray(e.data.ids) ? e.data.ids.map(String) : []
    mapReady.value = true
    sendAvailability()
  }
  if (e.data?.type === 'mamba:table') {
    selectedTable.value = e.data.table
    if (e.data.table) detailsOpen.value = true
    error.value = ''
  }
}
function sendAvailability() {
  if (mapReady.value) mapFrame.value?.contentWindow?.postMessage({ type: 'mamba:availability', ids: occupiedIds.value }, location.origin)
}
watch(occupiedIds, sendAvailability)
function sendMoveAvailability() {
  if (moveMapReady.value) moveMapFrame.value?.contentWindow?.postMessage({ type: 'mamba:availability', ids: movingOccupiedIds.value }, location.origin)
}
watch(movingOccupiedIds, sendMoveAvailability)
function beginMove(r) {
  if (r.status === 'Cancelada' || store.attendance.some(entry => entry.reservationId === r.id)) return
  if (!moveReservationId.value) moveMapReady.value = false
  moveReservationId.value = r.id
  moveTable.value = null
  cancelReservationId.value = null
  nextTick(() => document.getElementById('reservation-move')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
}
function closeMove() { moveReservationId.value = null; moveTable.value = null; moveMapReady.value = false }
function saveMove() {
  const r = movingReservation.value
  const table = moveTable.value
  if (!r || !table || r.status === 'Cancelada' || movingEvent.value?.soldOut ||
      String(table.id) === String(r.table.id) || movingOccupiedIds.value.includes(String(table.id)) ||
      !moveGuestsFit.value || store.attendance.some(entry => entry.reservationId === r.id)) {
    notify('No se puede mover a esa mesa. Elige una libre con capacidad suficiente.'); return
  }
  r.table = { id: table.id, kind: table.kind, zone: table.zone }
  r.capacity = capacity[typeOf(table)]
  r.price = Number(movingEvent.value.prices[typeOf(table)] || 0)
  r.guestListConfirmed = false
  closeMove()
  notify('Mesa actualizada. Confirma de nuevo la lista para generar invitaciones válidas.')
}
function cancelReservation(r) {
  if (r.status === 'Cancelada' || store.attendance.some(entry => entry.reservationId === r.id)) return
  if (moveReservationId.value === r.id) closeMove()
  r.status = 'Cancelada'
  r.guestListConfirmed = false
  cancelReservationId.value = null
  notify('Reserva cancelada. La mesa ya no figura como reservada en este navegador.')
}
function startBooking() {
  if (!selectedTable.value || event.value?.soldOut || occupiedIds.value.includes(String(selectedTable.value.id))) return
  reservationStep.value = 1
  navigate('booking')
}
const normalizePhone = value => {
  const digits = String(value || '').replace(/\D/g, '')
  return digits.length >= 8 ? digits.slice(-8) : digits
}
const blacklisted = (phone, eventId, name = '') => store.blacklist.find(entry =>
  (!entry.eventId || entry.eventId === eventId) &&
  (entry.phone ? normalizePhone(entry.phone) === normalizePhone(phone) : !!name && entry.name?.trim().toLocaleLowerCase('es') === name.trim().toLocaleLowerCase('es'))
)
function nextStep() {
  error.value = ''
  if (reservationStep.value === 1) {
    if (!form.name.trim() || !form.phone.trim()) { error.value = 'Ingresa tu nombre y WhatsApp para continuar.'; return }
    if (!/^[+()\d\s-]{7,20}$/.test(form.phone.trim())) { error.value = 'Ingresa un número de WhatsApp válido.'; return }
    if (blacklisted(form.phone, activeEventId.value, form.name)) { error.value = 'Este número tiene el acceso restringido para este evento. Consulta con el equipo.'; return }
    reservationStep.value = 2
  } else if (reservationStep.value === 2) reservationStep.value = 3
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function finishBooking() {
  if (blacklisted(form.phone, activeEventId.value, form.name)) { error.value = 'Este número tiene el acceso restringido para este evento. Consulta con el equipo.'; return }
  if (event.value?.soldOut || occupiedIds.value.includes(String(selectedTable.value?.id))) { error.value = 'Este evento o mesa ya no está disponible. Elige otra opción.'; return }
  const id = `MB-${Date.now().toString(36).toUpperCase()}`
  store.reservations.unshift({
    id, eventId: activeEventId.value, table: { ...selectedTable.value },
    name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(),
    repId: form.repId, price: selectedPrice.value, capacity: selectedCapacity.value,
    guests: form.guests.map(v => v.trim()).filter(Boolean), status: 'Confirmada', guestListConfirmed: false, created: new Date().toISOString()
  })
  reservationStep.value = 4
  notify('Reserva registrada. Ya puedes confirmar tu lista de invitados.')
}
function saveGuests(r) {
  r.guests = (r.guests || []).map(v => v.trim()).filter(Boolean).slice(0, r.capacity)
  if (!r.guests.length) { r.guestListConfirmed = false; notify('Agrega al menos un invitado para confirmar la lista.'); return }
  r.guestListConfirmed = true
  notify('Lista de invitados confirmada. Sus invitaciones QR ya están disponibles.')
}
function confirmReservation(r) {
  r.status = 'Confirmada'
  notify('Reserva marcada como confirmada. Ya puedes generar invitaciones.')
}
function createEvent() {
  if (!newEvent.name.trim() || !newEvent.date) { notify('Completa el nombre y la fecha del evento.'); return }
  store.events.push({
    id: `evt-${Date.now()}`, name: newEvent.name.trim(), date: newEvent.date,
    time: newEvent.time || '17:00', subtitle: newEvent.subtitle.trim() || 'Una experiencia para recordar.',
    status: newEvent.date < futureDate(0) ? 'Finalizado' : 'Publicado', soldOut: false,
    poster: newEvent.poster, prices: { clasica: 450, preferencial: 750, vip: 1200 }, color: 'orange'
  })
  Object.assign(newEvent, { name: '', date: '', time: '17:00', subtitle: '', poster: '' })
  notify('Evento creado. Ahora puedes ajustar sus precios.')
  adminTab.value = 'events'
}
function editEvent(item) {
  eventMenuId.value = null
  editingEventId.value = item.id
  Object.assign(eventDraft, {
    name: item.name, date: item.date, time: item.time, subtitle: item.subtitle || '',
    poster: item.poster || '', status: item.status, soldOut: !!item.soldOut,
    prices: { clasica: item.prices.clasica, preferencial: item.prices.preferencial, vip: item.prices.vip }
  })
  adminTab.value = 'editEvent'
}
function saveEvent() {
  const item = editingEvent.value
  if (!item || !eventDraft.name.trim() || !eventDraft.date) { notify('Completa el nombre y la fecha del evento.'); return }
  if (['clasica', 'preferencial', 'vip'].some(type => eventDraft.prices[type] === '' || !Number.isFinite(Number(eventDraft.prices[type])) || Number(eventDraft.prices[type]) < 0)) {
    notify('Ingresa precios válidos para las mesas.'); return
  }
  Object.assign(item, {
    name: eventDraft.name.trim(), date: eventDraft.date, time: eventDraft.time || '17:00',
    subtitle: eventDraft.subtitle.trim(), poster: eventDraft.poster, status: eventDraft.status,
    soldOut: eventDraft.status === 'Publicado' && eventDraft.soldOut,
    prices: Object.fromEntries(['clasica', 'preferencial', 'vip'].map(type => [type, Number(eventDraft.prices[type])]))
  })
  editingEventId.value = null
  adminTab.value = 'events'
  notify('Evento actualizado en este navegador.')
}
async function uploadImage(file, target, key = 'poster') {
  if (!file) return
  if (!file.type.startsWith('image/')) { notify('Selecciona un archivo de imagen.'); return }
  if (file.size > 10 * 1024 * 1024) { notify('La imagen debe pesar menos de 10 MB.'); return }
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, 800 / bitmap.width, 1100 / bitmap.height)
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const image = canvas.toDataURL('image/jpeg', 0.66)
    if (image.length > 450000) { notify('La imagen comprimida todavía es demasiado grande. Prueba una foto más liviana.'); return }
    target[key] = image
    notify('Imagen cargada en esta demo. Para publicarla a todos se necesita almacenamiento externo.')
  } catch { notify('No se pudo procesar esta imagen.') }
}
function addRep() {
  const name = newRep.value.trim()
  const phone = normalizePhone(newRepPhone.value)
  if (!name || phone.length !== 8) { notify('Completa el nombre y un número válido de 8 dígitos.'); return }
  if (store.reps.some(rep => normalizePhone(rep.phone) === phone)) { notify('Ese número ya pertenece a un relacionador.'); return }
  store.reps.push({ id: `rep-${Date.now()}`, name, phone: newRepPhone.value.trim(), code: name.split(/\s+/)[0].toUpperCase() })
  newRep.value = ''
  newRepPhone.value = ''
  repStage.value = 'list'
  notify('Relacionador agregado.')
}
function inviteLink(r, index) {
  const url = new URL(location.origin + location.pathname)
  const evt = store.events.find(e => e.id === r.eventId)
  const payload = { guest: r.guests[index].trim(), eventName: evt?.name || 'MAMBA', date: evt?.date || '', tableId: String(r.table.id), reservationId: r.id, eventId: r.eventId, index }
  url.searchParams.set('invite', btoa(unescape(encodeURIComponent(JSON.stringify(payload)))))
  return url.toString()
}
const qrGallery = reactive({})
const qrKey = (g) => `${g.reservation.id}:${g.index}:${g.name}`
let logoPromise
function qrLogo() {
  if (!logoPromise) logoPromise = new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = '/mamba-mark.png'
  })
  return logoPromise
}
async function inviteQrImage(r, index, width = 320) {
  const canvas = document.createElement('canvas')
  await QRCode.toCanvas(canvas, inviteLink(r, index), { width, margin: 3, errorCorrectionLevel: 'H', color: { dark: '#291e39', light: '#ffffff' } })
  const logo = await qrLogo()
  const ctx = canvas.getContext('2d')
  const center = canvas.width / 2
  const backing = canvas.width * .165
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.roundRect(center - backing / 2, center - backing / 2, backing, backing, backing * .2)
  ctx.fill()
  const tile = backing * .83
  ctx.fillStyle = '#352247'
  ctx.beginPath()
  ctx.roundRect(center - tile / 2, center - tile / 2, tile, tile, tile * .17)
  ctx.fill()
  const ratio = Math.min(tile * .78 / logo.width, tile * .78 / logo.height)
  ctx.drawImage(logo, center - logo.width * ratio / 2, center - logo.height * ratio / 2, logo.width * ratio, logo.height * ratio)
  return canvas.toDataURL('image/png')
}
async function generateQrs() {
  for (const guest of qrGuests.value) {
    const key = qrKey(guest)
    if (!qrGallery[key]) {
      try { qrGallery[key] = await inviteQrImage(guest.reservation, guest.index, 260) }
      catch { notify('No se pudo generar un QR. Inténtalo de nuevo.'); return }
    }
  }
}
async function showInvite(r, index) {
  inviteGuest.value = { reservationId: r.id, index }
  inviteImage.value = ''
  try {
    inviteImage.value = await inviteQrImage(r, index)
  } catch { notify('No se pudo generar el código QR. Inténtalo de nuevo.') }
}
function downloadInvite() {
  if (!inviteImage.value || !inviteGuest.value) return
  const a = document.createElement('a')
  a.href = inviteImage.value
  a.download = `mamba-invitacion-${inviteGuest.value.reservationId}-${inviteGuest.value.index + 1}.png`
  a.click()
}
function openAdmin(tab = 'overview') {
  if (tab === 'attendance') { stopCamera(); attendanceStage.value = 'choose'; attendanceEventId.value = '' }
  if (tab === 'reservations') { reservationStage.value = 'choose'; adminEventFilter.value = '' }
  adminTab.value = tab
  navigate('admin')
}
function enterAdmin() {
  adminUnlocked.value = true
  navigate('admin')
}
function leaveAdmin() {
  stopCamera()
  adminUnlocked.value = false
  closeMove()
  navigate('home')
}
function openReservations(id) {
  openAdmin('reservations')
  nextTick(() => { adminEventFilter.value = id; reservationStage.value = 'detail'; reservationView.value = 'guests' })
}
function selectReservationEvent(id) {
  closeMove()
  cancelReservationId.value = null
  adminEventFilter.value = id
  reservationView.value = 'reservations'
  search.value = ''
  tableSearch.value = ''
  openTableId.value = null
  reservationStage.value = 'detail'
}
function toggleTable(id) {
  openTableId.value = openTableId.value === id ? null : id
  if (openTableId.value && reservationView.value === 'qr') generateQrs()
}
function addBlacklist() {
  const name = blacklistName.value.trim()
  const phone = normalizePhone(blacklistPhone.value)
  if (phone.length !== 8) { notify('Ingresa un número de WhatsApp válido de 8 dígitos.'); return }
  if (store.blacklist.some(entry => normalizePhone(entry.phone) === phone && (entry.eventId || '') === blacklistEventId.value)) { notify('Este número ya está bloqueado para ese evento.'); return }
  store.blacklist.unshift({ id: `black-${Date.now()}`, name, phone: blacklistPhone.value.trim(), eventId: blacklistEventId.value, reason: blacklistReason.value.trim(), created: new Date().toISOString() })
  blacklistName.value = ''; blacklistPhone.value = ''; blacklistReason.value = ''
  blacklistEventId.value = ''
  blacklistStage.value = 'list'
  notify('Número agregado a la lista negra.')
}
function registerAttendance(raw) {
  const value = raw.trim()
  if (!value || !attendanceEventId.value) { notify('Selecciona un evento e ingresa un código.'); return }
  let payload
  try {
    const url = new URL(value)
    if (url.origin !== location.origin) throw new Error('Origen no válido')
    payload = JSON.parse(decodeURIComponent(escape(atob(url.searchParams.get('invite') || ''))))
  } catch { notify('Código no reconocido. Escanea el QR de invitación de MAMBA.'); return }
  const reservation = store.reservations.find(r => r.id === payload.reservationId && r.eventId === attendanceEventId.value)
  const index = Number(payload.index)
  if (!reservation || reservation.status !== 'Confirmada' || !reservation.guestListConfirmed || !Number.isInteger(index) || index < 0 || reservation.guests[index]?.trim() !== payload.guest || String(reservation.table.id) !== payload.tableId) {
    notify('Invitación no válida para este evento o lista de invitados sin confirmar.'); return
  }
  const guestName = reservation.guests[index].trim()
  if (blacklisted(reservation.phone, reservation.eventId, guestName)) { notify(`Número bloqueado para ${store.events.find(e=>e.id===reservation.eventId)?.name}. Revisa con el equipo.`); return }
  if (store.attendance.some(entry => entry.reservationId === reservation.id && entry.name === guestName)) { notify(`${guestName} ya ingresó.`); return }
  store.attendance.push({ reservationId: reservation.id, eventId: reservation.eventId, index, name: guestName, tableId: String(reservation.table.id), at: new Date().toISOString() })
  scanInput.value = ''
  notify(`Ingreso registrado: ${guestName} · mesa ${reservation.table.id}`)
}
function stopCamera() {
  if (scanFrame) cancelAnimationFrame(scanFrame)
  scanFrame = null
  cameraStream?.getTracks().forEach(track => track.stop())
  cameraStream = null
  cameraActive.value = false
}
async function startCamera() {
  cameraError.value = ''
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) { cameraError.value = 'El lector de cámara no está disponible en este navegador. Usa un escáner USB o pega el enlace del QR.'; return }
  try {
    const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
    if (adminTab.value !== 'attendance') { stream.getTracks().forEach(track => track.stop()); return }
    cameraStream = stream; cameraActive.value = true
    await nextTick()
    cameraVideo.value.srcObject = stream
    await cameraVideo.value.play()
    const scan = async () => {
      if (!cameraActive.value || !cameraVideo.value) return
      if (!scanBusy && cameraVideo.value.readyState >= 2) {
        scanBusy = true
        try {
          const codes = await detector.detect(cameraVideo.value)
          if (codes[0]) { registerAttendance(codes[0].rawValue); stopCamera(); return }
        } catch { cameraError.value = 'No se pudo leer la cámara. Prueba con el lector USB.'; stopCamera(); return }
        finally { scanBusy = false }
      }
      if (cameraActive.value) scanFrame = requestAnimationFrame(scan)
    }
    scanFrame = requestAnimationFrame(scan)
  } catch { stopCamera(); cameraError.value = 'No se pudo abrir la cámara. Revisa los permisos o usa un lector USB.' }
}
watch(adminTab, tab => {
  stopCamera()
  if (tab !== 'reservations') closeMove()
  eventMenuId.value = null
  if (tab === 'attendance') { attendanceStage.value = 'choose'; attendanceEventId.value = ''; scanInput.value = '' }
  if (tab === 'reservations') { reservationStage.value = 'choose'; adminEventFilter.value = ''; reservationView.value = 'reservations' }
  if (tab === 'blacklist') blacklistStage.value = 'list'
  if (tab === 'reps') repStage.value = 'list'
})
function openAttendance(id) {
  attendanceEventId.value = id
  attendanceStage.value = 'scanner'
  cameraError.value = ''
}
function scrollEvents() { navigate('home'); nextTick(() => document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })) }
function scrollSection(id) { navigate('home'); nextTick(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })) }
let deckTouchStart = null
let deckSwiped = false
let deckSelectionUntil = 0
let deckReadyAt = 0
function onDeckTouchStart(event) { deckTouchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY } }
function onDeckTouchEnd(event) {
  if (!deckTouchStart) return
  const dx = event.changedTouches[0].clientX - deckTouchStart.x
  const dy = event.changedTouches[0].clientY - deckTouchStart.y
  deckTouchStart = null
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    moveFeatured(dx < 0 ? 1 : -1)
    deckSelectionUntil = Date.now() + 12000
    deckSwiped = true
    setTimeout(() => { deckSwiped = false }, 350)
  }
}
function openDeckEvent(id) {
  if (deckSwiped) return
  if (homeEvent.value?.id !== id) {
    homeEventId.value = id
    deckSelectionUntil = Date.now() + 12000
    deckReadyAt = Date.now() + (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650)
    return
  }
  if (Date.now() < deckReadyAt) return
  openEvent(id)
}
function moveFeatured(direction) {
  const cards = upcomingEvents.value.slice(0, 3)
  if (cards.length < 2) return
  const index = cards.findIndex(item => item.id === homeEvent.value?.id)
  homeEventId.value = cards[(index + direction + cards.length) % cards.length].id
  deckReadyAt = Date.now() + (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650)
}
function deckClass(item) {
  const cards = upcomingEvents.value.slice(0, 3)
  const index = cards.findIndex(e => e.id === item.id)
  const active = cards.findIndex(e => e.id === homeEvent.value?.id)
  const slot = (index - active + cards.length) % cards.length
  return slot === 0 ? 'deck-front' : slot === 1 ? 'deck-right' : 'deck-left'
}
let tapeObserver
function observeTapes() {
  tapeObserver?.disconnect()
  if (page.value !== 'home') return
  document.querySelectorAll('.section-tape').forEach(tape => tapeObserver.observe(tape))
}
function updateTapeVisibility() {
  document.querySelectorAll('.section-tape').forEach(tape => {
    tape.classList.toggle('is-visible', tape.dataset.inView === 'true' && !document.hidden)
  })
}
watch(page, async () => {
  await nextTick()
  if (tapeObserver) observeTapes()
})
onMounted(() => {
  window.addEventListener('message', handleMapMessage)
  tapeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.dataset.inView = String(entry.isIntersecting)
      entry.target.classList.toggle('is-visible', entry.isIntersecting && !document.hidden)
    })
  })
  observeTapes()
  document.addEventListener('visibilitychange', updateTapeVisibility)
  deckTimer = window.setInterval(() => {
    if (page.value === 'home' && !deckPaused.value && Date.now() >= deckSelectionUntil && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) moveFeatured(1)
  }, 5200)
})
onUnmounted(() => { stopCamera(); tapeObserver?.disconnect(); document.removeEventListener('visibilitychange', updateTapeVisibility); window.removeEventListener('message', handleMapMessage); clearTimeout(toastTimer); clearInterval(deckTimer) })
</script>

<template>
  <div v-if="publicInvite" class="invite-page">
    <div class="invite-card" v-if="!publicInvite.missing">
      <div class="invite-glow"></div>
      <div class="brand-mark">M<span>✳</span>MBA</div>
      <span class="eyebrow">INVITACIÓN DIGITAL · MAMBA</span>
      <Ticket :size="52" class="invite-icon" />
      <h1>{{ publicInvite.guest }}</h1>
      <p>Estás en la lista para <strong>{{ publicInvite.event?.name }}</strong></p>
      <div class="invite-details"><span>{{ dateText(publicInvite.event?.date) }}</span><span>Mesa {{ publicInvite.reservation.table.id }}</span></div>
      <small>El ingreso se registra únicamente en el navegador del equipo de puerta; no hay validación en servidor.</small>
      <a href="/">Volver a MAMBA <ArrowRight :size="15" /></a>
    </div>
    <div class="invite-card" v-else><div class="brand-mark">M<span>✳</span>MBA</div><h1>Invitación no disponible</h1><p>El código de invitación no es válido.</p><a href="/">Volver al inicio <ArrowRight :size="15" /></a></div>
  </div>
  <div v-else class="app-shell">
    <div v-if="page === 'home'" class="home-announcement"><Sunset :size="14" aria-hidden="true" /> SUNSET CLUB · TU PRÓXIMA HISTORIA EMPIEZA AQUÍ <button @click="scrollEvents">VER EVENTOS <ArrowRight :size="13" /></button></div>
    <header class="site-header" :class="{ 'header-light': page !== 'home', 'home-header': page === 'home' }" v-if="page !== 'admin' && page !== 'login'">
      <button class="logo brand-with-mark" @click="navigate('home')" aria-label="MAMBA inicio"><img src="/mamba-mark.png" alt="" /><span class="brand-word">MAMBA<small>SUNSET CLUB</small></span></button>
      <nav class="main-nav" :class="{ open: mobileMenu }">
        <button @click="navigate('home')">Inicio</button>
        <button @click="scrollEvents">Eventos</button>
        <button @click="scrollSection('ubicacion')">Ubicación</button>
      </nav>
      <button class="header-cta" @click="scrollEvents">Reservar mesa <ArrowRight :size="16" /></button>
      <button class="mobile-toggle" @click="mobileMenu = !mobileMenu" :aria-label="mobileMenu ? 'Cerrar menú' : 'Abrir menú'"><X v-if="mobileMenu" :size="22" /><Menu v-else :size="22" /></button>
    </header>

    <main v-if="page === 'home'">
      <section class="hero hero-editorial">
        <div class="hero-art"><div class="hero-orb"></div><div class="hero-ring ring-one"></div><div class="hero-ring ring-two"></div><div class="hero-horizon"></div><div class="hero-noise"></div><img class="hero-monogram" src="/mamba-mark.png" alt="" /></div>
        <div class="hero-content wrap">
          <div class="hero-copy">
            <div class="hero-topline"><span class="live-dot"></span> MAMBA SUNSET CLUB <span class="hero-line"></span> BOLIVIA</div>
             <h1>EL MEJOR<br /><em>SUNSET</em><br />DE BOLIVIA.</h1>
            <p>Música, tu gente y una mesa para quedarse. Elige tu fecha y empieza la noche en MAMBA.</p>
            <div class="hero-action-list">
              <button v-if="homeEvent" @click="openEvent(homeEvent.id)"><span><CalendarDays :size="19" /></span><strong>{{ homeEvent.soldOut ? 'VER EVENTO AGOTADO' : 'RESERVAR MESA · PRÓXIMO EVENTO' }} <small>{{ homeEvent.name }} · {{ dateShort(homeEvent.date) }}</small></strong><ArrowRight :size="20" /></button>
              <a :href="MAPS_URL" target="_blank" rel="noopener noreferrer"><span><MapPin :size="19" /></span><strong>CÓMO LLEGAR <small>Ubicación en Google Maps</small></strong><ExternalLink :size="18" /></a>
            </div>
          </div>
          <div class="hero-poster-area" @mouseenter="deckPaused = true" @mouseleave="deckPaused = false" @focusin="deckPaused = true" @focusout="deckPaused = false">
            <div class="event-deck" aria-label="Carteles de los próximos eventos; desliza para cambiar" @touchstart.passive="onDeckTouchStart" @touchend.passive="onDeckTouchEnd">
              <button v-for="item in upcomingEvents.slice(0,3)" :key="item.id" class="deck-card" :class="deckClass(item)" :aria-pressed="homeEvent?.id === item.id" :aria-label="(homeEvent?.id === item.id ? (item.soldOut ? 'Ver evento agotado: ' : 'Ver mesas de ') : 'Poner en el centro ') + item.name" @click="openDeckEvent(item.id)">
                <img v-if="item.poster" :src="item.poster" :alt="'Cartel de ' + item.name" />
                <div v-else class="deck-fallback" :class="'poster-'+item.color">{{ item.name }}</div>
                <div v-if="item.soldOut" class="soldout-card-tapes" aria-hidden="true">
                  <span class="soldout-card-tape soldout-card-tape--top">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                  <span class="soldout-card-tape soldout-card-tape--middle">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                  <span class="soldout-card-tape soldout-card-tape--bottom">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                </div>
              </button>
            </div>
          </div>
          <div class="hero-foot"><span>EL ATARDECER ES SOLO EL COMIENZO</span><span>DESLIZA PARA DESCUBRIR ↓</span></div>
        </div>
      </section>

      <div class="section-tape section-tape--acid" aria-hidden="true">
        <div class="section-tape-track">
          <span v-for="n in 2" :key="n" class="section-tape-repeat">
            <span v-for="i in 4" :key="i" class="section-tape-phrase">
              <span>MAMBA</span><Headphones :size="18" /><span>MÚSICA</span><Music2 :size="18" /><span>SUNSET</span><Sunset :size="18" /><span>MESAS</span><Martini :size="18" />
            </span>
          </span>
        </div>
      </div>
      <section id="eventos" class="events-section">
        <div class="wrap">
            <div class="events-head"><div><h2>PRÓXIMAS <em>FECHAS.</em></h2><p>Elige el evento. La mesa viene después.</p></div><span class="events-count">{{ upcomingEvents.length }} EN CARTELERA · FECHAS DE MUESTRA</span></div>
          <div class="event-select-grid">
            <article v-for="item in upcomingEvents.slice(0,3)" :key="item.id" class="select-card" :class="{ 'sold-out-event': item.soldOut }" role="link" tabindex="0" :aria-label="'Ver ' + item.name + (item.soldOut ? ', agotado' : ', reservar mesa')" @click="openEvent(item.id)" @keydown.enter.self="openEvent(item.id)" @keydown.space.self.prevent="openEvent(item.id)">
              <div class="select-card-poster" :class="'poster-' + item.color">
                <img v-if="item.poster" :src="item.poster" :alt="'Cartel de ' + item.name" />
                <div v-else class="select-card-art"><div class="poster-sun"></div><div class="poster-sea"></div><strong>{{ item.name }}</strong><small>MAMBA · {{ dateShort(item.date) }}</small></div>
                <div v-if="item.soldOut" class="soldout-card-tapes" aria-hidden="true">
                  <span class="soldout-card-tape soldout-card-tape--top">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                  <span class="soldout-card-tape soldout-card-tape--middle">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                  <span class="soldout-card-tape soldout-card-tape--bottom">SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span>
                </div>
              </div>
              <div class="select-card-info"><div><span>{{ dateText(item.date) }} · {{ item.time }}</span><h3>{{ item.name }}</h3><p>{{ item.subtitle }}</p></div><span class="select-card-arrow"><ArrowRight :size="21" /></span></div>
              <div v-if="occupancy(item)" class="event-occupancy"><div><span>OCUPACIÓN DEMO</span><strong>{{ occupancy(item).percent }}% <small>· {{ occupancy(item).count }}/{{ occupancy(item).total }} mesas</small></strong></div><div class="occupancy-track" role="progressbar" :aria-label="'Ocupación ilustrativa de ' + item.name" :aria-valuenow="occupancy(item).percent" aria-valuemin="0" aria-valuemax="100"><span :style="{ width: occupancy(item).percent + '%' }"></span></div></div>
              <div class="select-card-actions"><button @click.stop="openEvent(item.id)">{{ item.soldOut ? 'Ver evento agotado' : 'Reservar mesa' }} <ArrowRight :size="16" /></button></div>
            </article>
          </div>
          <div v-if="upcomingEvents.length > 3" class="more-events"><button v-for="item in upcomingEvents.slice(3)" :key="item.id" @click="openEvent(item.id)">{{ item.name }} · {{ dateShort(item.date) }} <ArrowRight :size="16" /></button></div>
        </div>
      </section>
      <div class="section-tape section-tape--warm" aria-hidden="true">
        <div class="section-tape-track">
          <span v-for="n in 2" :key="n" class="section-tape-repeat">
            <span v-for="i in 4" :key="i" class="section-tape-phrase">
              <span>MAMBA</span><Headphones :size="18" /><span>MÚSICA</span><Music2 :size="18" /><span>SUNSET</span><Sunset :size="18" /><span>MESAS</span><Martini :size="18" />
            </span>
          </span>
        </div>
      </div>
       <section id="ubicacion" class="location-section"><div class="wrap location-grid"><div class="location-copy"><div class="section-kicker"><MapPin :size="18" /> NOS VEMOS EN MAMBA</div><h2>EL PUNTO<br /><em>DE ENCUENTRO.</em></h2><p>En Cochabamba, donde el atardecer se convierte en plan. Abre el mapa y encuentra el camino.</p><a :href="MAPS_URL" target="_blank" rel="noopener noreferrer">ABRIR EN GOOGLE MAPS <ExternalLink :size="17" /></a><span>COCHABAMBA · BOLIVIA</span></div><div class="location-map"><iframe title="Ubicación de Mamba en Google Maps" src="https://maps.google.com/maps?q=-17.3709304,-66.1534489&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><span class="map-location-tag"><MapPin :size="15" /> MAMBA · COCHABAMBA</span><div class="location-mobile-card"><MapPin :size="34" aria-hidden="true" /><strong>MAMBA<br />COCHABAMBA</strong><p>Abre la ubicación para ver el camino en tu teléfono.</p><a :href="MAPS_URL" target="_blank" rel="noopener noreferrer">VER EN GOOGLE MAPS <ExternalLink :size="17" /></a></div></div></div></section>
    </main>

    <main v-if="page === 'map' && event" class="map-page">
      <div class="map-top wrap"><button class="back-link" @click="scrollEvents"><ArrowLeft :size="17" /> Todos los eventos</button><span class="demo-label"><span class="live-dot"></span> MAPA INTERACTIVO</span></div>
      <div class="map-heading wrap"><div><div class="section-kicker">{{ event.soldOut ? 'NO QUEDAN MESAS DISPONIBLES' : 'PASO 01 / ELIGE TU LUGAR' }}</div><h1>{{ event.soldOut ? 'Una noche' : 'Encuentra' }} <em>{{ event.soldOut ? 'inolvidable.' : 'tu mesa.' }}</em></h1><p>{{ event.soldOut ? 'Las reservas para este evento se agotaron. Puedes explorar el mapa o elegir otra fecha.' : `Explora el espacio, toca una mesa y empieza tu reserva para ${event.name}.` }}</p></div><div class="event-chip"><CalendarDays :size="18" /><span><strong>{{ event.name }}</strong><small>{{ dateText(event.date) }} · {{ event.time }}</small></span><span v-if="event.soldOut" class="soldout-chip">SOLD OUT</span></div></div>
      <div v-if="occupancy(event)" class="map-occupancy wrap"><div><span>MESAS OCUPADAS · DEMO</span><strong>{{ occupancy(event).percent }}%</strong><small>{{ occupancy(event).count }} de {{ occupancy(event).total }} mesas</small></div><div class="occupancy-track" role="progressbar" aria-label="Ocupación ilustrativa del evento" :aria-valuenow="occupancy(event).percent" aria-valuemin="0" aria-valuemax="100"><span :style="{ width: occupancy(event).percent + '%' }"></span></div></div>
      <div class="map-layout wrap">
        <div class="map-container" :class="{ 'map-sold-out': event.soldOut }">
           <iframe ref="mapFrame" title="Mapa interactivo de mesas MAMBA" src="/map.html" allow="webgl"></iframe>
          <div v-if="event.soldOut" class="soldout-overlay" aria-label="Evento agotado">
             <div class="soldout-tape tape-top"><span>SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span></div>
             <div class="soldout-tape tape-middle"><span>SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span></div>
             <div class="soldout-tape tape-bottom"><span>SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT · SOLD OUT</span></div>
          </div>
          <span class="map-watermark">MAMBA · MAPA INTERACTIVO</span>
        </div>
         <aside class="map-sidebar" :class="{ 'is-collapsed': !detailsOpen }">
           <button class="map-details-toggle" :aria-expanded="detailsOpen" @click="detailsOpen = !detailsOpen"><span>{{ event.soldOut ? 'EVENTO AGOTADO' : selectedTable ? `MESA ${selectedTable.id}` : 'DETALLES DE MESA' }}</span><span>{{ detailsOpen ? 'Ocultar' : 'Mostrar' }} <ChevronDown :size="16" /></span></button>
           <div v-if="detailsOpen" class="map-details-body">
             <template v-if="event.soldOut"><p>Las reservas de esta fecha están cerradas.</p><button class="btn btn-orange full" @click="scrollEvents">Ver otras fechas <ArrowRight :size="18" /></button></template>
             <template v-else-if="selectedTable"><strong class="map-table-number">Mesa {{ selectedTable.id }}</strong><div class="map-facts"><div><span>Precio</span><b>{{ currency(selectedPrice) }}</b></div><div><span>Estado</span><b :class="occupiedIds.includes(String(selectedTable.id)) ? 'state-busy' : 'state-free'">{{ occupiedIds.includes(String(selectedTable.id)) ? 'Ocupada' : 'Disponible' }}</b></div></div><button class="btn btn-orange full" :disabled="occupiedIds.includes(String(selectedTable.id))" @click="startBooking">Continuar reserva <ArrowRight :size="18" /></button></template>
             <p v-else>Selecciona una mesa en el mapa para ver su precio y estado.</p>
           </div>
         </aside>
      </div>
      <div class="map-legend wrap"><span><i class="legend-available"></i> Disponible</span><span><i class="legend-occupied"></i> Ocupada</span><span><i class="legend-selected"></i> Seleccionada</span><span>Disponibilidad ilustrativa · solo en este navegador</span></div>
    </main>

    <main v-if="page === 'booking' && event && selectedTable" class="booking-page wrap">
      <button class="back-link" @click="reservationStep === 4 ? openAdmin('reservations') : reservationStep > 1 ? reservationStep-- : navigate('map')"><ArrowLeft :size="17" /> {{ reservationStep === 4 ? 'Ver en panel demo' : 'Volver' }}</button>
      <div class="booking-heading"><div class="section-kicker">MAMBA / RESERVAS</div><h1>{{ reservationStep === 4 ? 'Así empieza una gran noche.' : 'Ya casi es tuya.' }}</h1><p>{{ event.name }} · {{ dateText(event.date) }} · Mesa {{ selectedTable.id }}</p></div>
      <div class="steps"><div v-for="(s, i) in ['Tus datos', 'Invitados', 'Pago QR', 'Listo']" :key="s" :class="{ active: reservationStep === i + 1, done: reservationStep > i + 1 }"><span>{{ reservationStep > i + 1 ? '✓' : String(i + 1).padStart(2, '0') }}</span>{{ s }}</div></div>
      <div class="booking-layout">
        <div class="booking-panel">
           <template v-if="reservationStep === 1"><div class="panel-eyebrow">01 / TUS DATOS</div><h2>Primero, hablemos de ti.</h2><p>Necesitamos unos datos para identificar tu reserva.</p><div class="form-grid"><label>Nombre completo *<input v-model="form.name" placeholder="Tu nombre y apellido" autocomplete="name" maxlength="80" /></label><label>WhatsApp *<input v-model="form.phone" placeholder="+591 70000000" type="tel" autocomplete="tel" maxlength="20" /></label><label class="span-2">Correo electrónico <span>(opcional)</span><input v-model="form.email" placeholder="tu@correo.com" type="email" autocomplete="email" /></label><label class="span-2">Tu rela de confianza <span>(opcional)</span><select v-model="form.repId"><option value="">Voy por mi cuenta</option><option v-for="rep in store.reps" :key="rep.id" :value="rep.id">{{ rep.name }}</option></select></label></div><p class="form-error" v-if="error">{{ error }}</p><button class="btn btn-orange" @click="nextStep">Continuar <ArrowRight :size="18" /></button></template>
           <template v-if="reservationStep === 2"><div class="panel-eyebrow">02 / INVITADOS</div><h2>La mejor parte: tu gente.</h2><p>Agrega hasta {{ selectedCapacity }} invitados ahora, o completa la lista después desde el panel. Las invitaciones QR estarán disponibles cuando confirmes tu lista.</p><div class="guest-inputs"><label v-for="(_, index) in form.guests" :key="index"><span>INVITADO {{ String(index + 1).padStart(2, '0') }}</span><input v-model="form.guests[index]" :placeholder="'Nombre del invitado ' + (index + 1)" maxlength="80" /><button aria-label="Quitar invitado" @click="form.guests.splice(index, 1)"><X :size="17" /></button></label></div><button class="add-button" :disabled="form.guests.length >= selectedCapacity" @click="form.guests.push('')"><Plus :size="17" /> Agregar invitado <span>{{ form.guests.length }} / {{ selectedCapacity }}</span></button><div class="booking-actions"><button class="btn btn-orange" @click="nextStep">Continuar al pago <ArrowRight :size="18" /></button><span>Puedes hacerlo después</span></div></template>
           <template v-if="reservationStep === 3"><div class="panel-eyebrow">03 / PAGO QR</div><h2>Un último paso.</h2><p>Este pago es una simulación visual. No existe un QR bancario real ni se cobra dinero. Al continuar, la reserva se marcará como confirmada <strong>solo en este navegador</strong>; quedará pendiente confirmar tu lista de invitados.</p><div class="payment-box"><div class="fake-qr" aria-label="QR decorativo con logo MAMBA; no escaneable"><span><img src="/mamba-mark.png" alt="MAMBA" /><small>NO REAL</small></span></div><div><span class="panel-eyebrow">MONTO DE EJEMPLO</span><strong>{{ currency(selectedPrice) }}</strong><small>Pago por QR · no escanear</small><p>En la versión real aquí se mostraría el QR del proveedor de pagos.</p></div></div><div class="notice"><CircleHelp :size="18" /> No realices ningún pago. Este flujo solo demuestra cómo funcionaría la experiencia.</div><p class="form-error" v-if="error">{{ error }}</p><button class="btn btn-orange" @click="finishBooking">Confirmar reserva local <ArrowRight :size="18" /></button></template>
           <template v-if="reservationStep === 4"><div class="success-icon"><Check :size="34" /></div><div class="panel-eyebrow">RESERVA CONFIRMADA EN ESTE NAVEGADOR</div><h2>Tu mesa está apartada.</h2><p>Lo siguiente es <strong>confirmar la lista de invitados</strong>. Desde el panel podrás completar sus nombres y generar sus invitaciones QR.</p><div class="notice"><CircleHelp :size="18" /> No se realizó ningún cobro ni se envió una confirmación real. Los datos se guardan solo en este navegador.</div><button class="btn btn-orange" @click="openReservations(activeEventId)">Ir a mi lista de invitados <ArrowRight :size="18" /></button></template>
        </div>
         <aside class="booking-summary"><div class="panel-eyebrow">TU RESERVA</div><div class="summary-event-art"><span>MAMBA SUNSET CLUB</span><strong>{{ event.name }}</strong></div><div class="summary-body"><h3>{{ event.name }}</h3><p><CalendarDays :size="15" /> {{ dateText(event.date) }} · {{ event.time }}</p><div class="summary-line"><span>Mesa</span><strong>{{ selectedTable.id }} · {{ typeName[selectedType] }}</strong></div><div class="summary-line"><span>Capacidad</span><strong>{{ selectedCapacity }} personas</strong></div><div class="summary-line"><span>Zona</span><strong>{{ selectedTable.zone }}</strong></div><div class="summary-total"><span>Total demo</span><strong>{{ currency(selectedPrice) }}</strong></div><small>Precio de muestra configurable desde el panel.</small></div></aside>
      </div>
    </main>

    <main v-if="page === 'login'" class="control-login">
      <div class="control-login-brand"><img src="/mamba-mark.png" alt="" /><span>MAMBA<small>CONTROL ROOM</small></span></div>
      <form class="control-login-card" @submit.prevent="enterAdmin">
        <span class="control-login-tag">ACCESO DE MUESTRA</span>
        <h1>Todo listo para operar.</h1>
        <p>Consulta eventos, mesas e invitados en el panel de esta demo local.</p>
        <label for="control-user">Usuario <span>(opcional)</span></label>
        <input id="control-user" type="text" autocomplete="off" placeholder="Equipo MAMBA" />
        <label for="control-code">Contraseña <span>(opcional)</span></label>
        <input id="control-code" type="password" autocomplete="off" placeholder="Puedes dejarla vacía" />
        <small>Acceso demo sin validación: puedes entrar con ambos campos vacíos. Los datos se guardan solo en este navegador.</small>
        <button class="admin-primary" type="submit">Entrar al panel <ArrowRight :size="17" /></button>
        <button class="control-login-back" type="button" @click="navigate('home')"><ArrowLeft :size="16" /> Volver al sitio</button>
      </form>
    </main>
    <div v-if="page === 'admin' && adminUnlocked" class="admin-shell">
      <aside class="admin-sidebar" :class="{ open: mobileMenu }">
        <button class="admin-logo brand-with-mark" @click="navigate('home')"><img src="/mamba-mark.png" alt="" /><span class="brand-word">MAMBA<small>CONTROL ROOM</small></span></button>
        <div class="sidebar-label">MENÚ PRINCIPAL</div>
        <button :class="{ active: adminTab === 'overview' }" @click="adminTab='overview'; mobileMenu=false"><LayoutDashboard :size="18" /> Resumen</button>
        <button :class="{ active: ['events','newEvent','editEvent'].includes(adminTab) }" @click="adminTab='events'; mobileMenu=false"><CalendarDays :size="18" /> Eventos <span>{{ store.events.length }}</span></button>
        <button :class="{ active: adminTab === 'reservations' }" @click="adminTab='reservations'; mobileMenu=false"><Ticket :size="18" /> Reservas <span>{{ store.reservations.length }}</span></button>
        <button :class="{ active: adminTab === 'finances' }" @click="adminTab='finances'; mobileMenu=false"><CreditCard :size="18" /> Finanzas <span>{{ store.events.length }}</span></button>
        <button :class="{ active: adminTab === 'attendance' }" @click="adminTab='attendance'; mobileMenu=false"><ScanLine :size="18" /> Asistencia <span>{{ store.attendance.length }}</span></button>
        <button :class="{ active: adminTab === 'blacklist' }" @click="adminTab='blacklist'; blacklistStage='list'; mobileMenu=false"><Ban :size="18" /> Lista negra <span>{{ store.blacklist.length }}</span></button>
        <button :class="{ active: adminTab === 'reps' }" @click="adminTab='reps'; repStage='list'; mobileMenu=false"><Users :size="18" /> Relacionadores</button>
        <div class="sidebar-bottom"><div class="sidebar-demo"><Sparkles :size="18" /><strong>Control room</strong><p>Los datos de esta versión se guardan en este navegador.</p></div><button @click="navigate('home')"><ArrowLeft :size="18" /> Volver al sitio</button><button @click="leaveAdmin"><X :size="18" /> Cerrar sesión</button></div>
      </aside>
      <div class="admin-main">
        <header class="admin-header"><div class="admin-header-left"><button class="admin-mobile-menu" aria-label="Abrir menú del panel" @click="mobileMenu=!mobileMenu"><Menu :size="21" /></button><span>PANEL DE CONTROL</span><ChevronRight :size="14" /><strong>{{ { overview: 'Resumen', events: 'Eventos', newEvent: 'Nuevo evento', editEvent: 'Editar evento', reservations: 'Reservas', finances: 'Finanzas', attendance: 'Asistencia', blacklist: 'Lista negra', reps: 'Relacionadores' }[adminTab] }}</strong></div><div class="admin-header-right"><span class="admin-live"><span class="live-dot"></span> MAMBA SUNSET CLUB</span><button class="admin-avatar" @click="leaveAdmin" aria-label="Cerrar sesión" title="Cerrar sesión">M</button></div></header>
        <main class="admin-content">
          <template v-if="adminTab === 'overview'">
            <div class="admin-title-row"><div><div class="admin-overline">VISTA GENERAL / MAMBA</div><h1>Buenas tardes<span class="period">.</span></h1><p>Este es el pulso de tus eventos, en un solo lugar.</p></div><div class="reservation-title-actions"><button v-if="missingSamples.length" class="admin-secondary" @click="loadSampleData"><Sparkles :size="16" /> Cargar ejemplos</button><button class="admin-primary" @click="adminTab='newEvent'"><Plus :size="17" /> Nuevo evento</button></div></div>
            <div class="kpi-grid"><div class="kpi"><div><span>EVENTOS PUBLICADOS</span><CalendarDays :size="19" /></div><strong>{{ store.events.filter(e => e.status === 'Publicado').length.toString().padStart(2,'0') }}</strong><small>En tu agenda actual</small></div><div class="kpi"><div><span>RESERVAS TOTALES</span><Ticket :size="19" /></div><strong>{{ store.reservations.length.toString().padStart(2,'0') }}</strong><small>{{ store.reservations.filter(r => !r.guestListConfirmed && r.status !== 'Cancelada').length }} listas por confirmar</small></div><div class="kpi"><div><span>INVITADOS EN LISTA</span><Users :size="19" /></div><strong>{{ totalGuests.toString().padStart(2,'0') }}</strong><small>En todas las reservas</small></div><div class="kpi accent"><div><span>MONTO DE RESERVAS</span><CreditCard :size="19" /></div><strong>{{ currency(revenue) }}</strong><small>Importes ilustrativos · sin cobros reales</small></div></div>
            <section class="admin-card finance-overview"><div class="card-head"><div><span class="admin-overline">PULSO DE LA CARTELERA</span><h2>Montos por evento</h2></div><button @click="adminTab='finances'">Ver estadísticas <ArrowRight :size="15" /></button></div><div class="finance-preview-list"><div v-for="stat in financeStats.slice(0,4)" :key="stat.event.id"><span>{{ stat.event.name }}</span><div class="finance-bar-track"><span :style="{ width: (stat.amount / financeMaxAmount * 100) + '%' }"></span></div><strong>{{ currency(stat.amount) }}</strong></div></div><small>Valores ilustrativos de reservas locales; no representan cobros realizados.</small></section>
            <div class="overview-grid"><section class="admin-card"><div class="card-head"><div><span class="admin-overline">LO QUE VIENE</span><h2>Próximos eventos</h2></div><button @click="adminTab='events'">Ver todos <ArrowRight :size="15" /></button></div><div class="upcoming-list"><div v-for="item in store.events.slice(0,4)" :key="item.id"><div class="mini-date"><b>{{ new Date(item.date+'T12:00:00').getDate() }}</b><small>{{ new Date(item.date+'T12:00:00').toLocaleDateString('es-BO',{month:'short'}) }}</small></div><div><strong>{{ item.name }}</strong><small>{{ item.time }} · {{ store.reservations.filter(r=>r.eventId===item.id).length }} reservas</small></div><span class="status published">Publicado</span></div></div></section><section class="admin-card"><div class="card-head"><div><span class="admin-overline">ACCESO RÁPIDO</span><h2>Atajos de gestión</h2></div></div><div class="quick-list"><button @click="adminTab='events'"><span><CalendarDays :size="20" /></span><div><strong>Configurar eventos</strong><small>Fechas y precios de mesas</small></div><ArrowRight :size="17" /></button><button @click="adminTab='reservations'"><span><Ticket :size="20" /></span><div><strong>Reservas e invitados</strong><small>Mesas, listas y códigos QR</small></div><ArrowRight :size="17" /></button><button @click="adminTab='attendance'"><span><ScanLine :size="20" /></span><div><strong>Control de asistencia</strong><small>Ingreso por evento</small></div><ArrowRight :size="17" /></button><button @click="adminTab='blacklist'"><span><Ban :size="20" /></span><div><strong>Lista negra</strong><small>Accesos restringidos</small></div><ArrowRight :size="17" /></button></div></section></div>
            <section class="admin-card recent"><div class="card-head"><div><span class="admin-overline">ACTIVIDAD</span><h2>Reservas recientes</h2></div><button @click="adminTab='reservations'">Ver todas <ArrowRight :size="15" /></button></div><div v-if="!store.reservations.length" class="empty-state"><Ticket :size="30" /><strong>La noche aún está por comenzar</strong><p>Las reservas aparecerán aquí cuando alguien elija una mesa.</p><button @click="navigate('home')">Ir a eventos <ArrowRight :size="15" /></button></div><div v-else class="table-scroll"><table><thead><tr><th>CLIENTE</th><th>EVENTO</th><th>MESA</th><th>IMPORTE</th><th>ESTADO</th></tr></thead><tbody><tr v-for="r in store.reservations.slice(0,5)" :key="r.id"><td><strong>{{ r.name }}</strong></td><td>{{ store.events.find(e=>e.id===r.eventId)?.name }}</td><td>{{ r.table.id }}</td><td>{{ currency(r.price) }}</td><td><span class="status" :class="r.status === 'Confirmada' ? 'confirmed' : 'pending'">{{ r.status }}</span></td></tr></tbody></table></div></section>
          </template>
          <template v-if="adminTab === 'events'">
            <div class="admin-title-row"><div><div class="admin-overline">AGENDA / CONFIGURACIÓN</div><h1>Eventos<span class="period">.</span></h1><p>Tu cartelera, precios y disponibilidad en un solo lugar.</p></div><button class="admin-primary" @click="adminTab='newEvent'"><Plus :size="17" /> Nuevo evento</button></div>
            <div class="section-heading-admin"><h2>Todos los eventos <span>{{ store.events.length }}</span></h2><div class="admin-view-switch"><button :class="{active:eventView==='cards'}" @click="eventView='cards'"><LayoutGrid :size="15" /> Cards</button><button :class="{active:eventView==='list'}" @click="eventView='list'"><List :size="15" /> Lista</button></div></div>
            <div v-if="eventView==='list'" class="admin-card table-scroll"><table class="admin-events-table"><thead><tr><th>EVENTO</th><th>FECHA</th><th>RESERVAS</th><th>ESTADO</th><th>ACCIÓN</th></tr></thead><tbody><tr v-for="item in store.events" :key="item.id"><td><div class="event-list-name"><img v-if="item.poster" :src="item.poster" :alt="'Cartel de '+item.name" /><strong>{{ item.name }}</strong></div></td><td>{{ dateText(item.date) }} · {{ item.time }}</td><td>{{ store.reservations.filter(r=>r.eventId===item.id).length }}</td><td><span class="status" :class="item.status==='Publicado'?'published':'pending'">{{ item.soldOut ? 'Agotado' : item.status }}</span></td><td><div class="event-menu-wrap"><button class="event-menu-trigger" :aria-label="'Opciones de '+item.name" :aria-expanded="eventMenuId===item.id" @click="eventMenuId=eventMenuId===item.id?null:item.id"><MoreHorizontal :size="21" /></button><div v-if="eventMenuId===item.id" class="event-menu"><button @click="editEvent(item)"><ImagePlus :size="15" /> Editar evento</button><button @click="eventMenuId=null; openEvent(item.id)"><ExternalLink :size="15" /> Ver mapa</button></div></div></td></tr></tbody></table></div>
            <div v-else class="event-admin-list"><div class="admin-card admin-event" v-for="item in store.events" :key="item.id">
              <div class="admin-event-top"><div class="mini-date"><b>{{ new Date(item.date+'T12:00:00').getDate() }}</b><small>{{ new Date(item.date+'T12:00:00').toLocaleDateString('es-BO',{month:'short'}) }}</small></div><div><h3>{{ item.name }}</h3><p>{{ dateText(item.date) }} · {{ item.time }} <span v-if="item.demo">· Ejemplo demo</span></p></div><span class="status" :class="item.status==='Publicado'?'published':'pending'">{{ item.status }}</span></div>
              <div class="admin-poster-row"><div class="admin-poster-preview" :class="'poster-'+item.color"><img v-if="item.poster" :src="item.poster" :alt="'Cartel de '+item.name" /><ImagePlus v-else :size="21" /></div><div><strong>Cartel / banner</strong><small>{{ item.poster ? 'Imagen cargada en este navegador' : 'Sin cartel cargado' }}</small></div></div>
              <div class="event-price-summary"><span v-for="type in ['clasica','preferencial','vip']" :key="type">{{ typeName[type] }} <strong>{{ currency(item.prices[type]) }}</strong></span></div>
              <div class="admin-event-foot"><span>{{ store.reservations.filter(r=>r.eventId===item.id).length }} reservas · {{ item.soldOut ? 'Sold out' : item.status }}</span><button @click="editEvent(item)">Editar evento <ArrowRight :size="15" /></button><button @click="openEvent(item.id)">Ver mapa <ExternalLink :size="15" /></button></div>
            </div></div>
          </template>
          <template v-if="adminTab === 'editEvent' && editingEvent">
            <button class="back-link admin-back-link" @click="adminTab='events'; editingEventId=null"><ArrowLeft :size="16" /> Volver a eventos</button>
            <div class="admin-title-row"><div><div class="admin-overline">AGENDA / EDITAR EVENTO</div><h1>{{ editingEvent.name }}<span class="period">.</span></h1><p>Los cambios se aplican únicamente cuando guardes este evento.</p></div></div>
            <div class="new-event-layout"><div class="admin-card new-event-panel"><div class="card-head"><div><span class="admin-overline">CONFIGURACIÓN / {{ editingEvent.id }}</span><h2>Detalles del evento</h2></div><CalendarDays :size="21" /></div><form class="new-event-form" @submit.prevent="saveEvent">
              <label>Nombre del evento<input v-model="eventDraft.name" required maxlength="80" /></label>
              <div class="new-event-fields"><label>Fecha<input v-model="eventDraft.date" type="date" required /></label><label>Hora<input v-model="eventDraft.time" type="time" /></label></div>
              <label>Descripción breve<input v-model="eventDraft.subtitle" maxlength="120" /></label>
              <label class="poster-upload"><ImagePlus :size="17" /> {{ eventDraft.poster ? 'Cambiar cartel' : 'Subir cartel del evento' }}<input type="file" accept="image/*" @change="uploadImage($event.target.files[0],eventDraft); $event.target.value=''" /></label>
              <div class="event-edit-prices"><span class="admin-overline">PRECIO POR MESA</span><div class="event-edit-price-grid"><label v-for="type in ['clasica','preferencial','vip']" :key="type">{{ typeName[type] }} · {{ capacity[type] }} personas <span>Bs <input v-model.number="eventDraft.prices[type]" type="number" min="0" step="10" required :aria-label="'Precio '+type" /></span></label></div></div>
              <div class="event-edit-settings"><label>Estado del evento<select v-model="eventDraft.status"><option>Publicado</option><option>Finalizado</option></select></label><label v-if="eventDraft.status==='Publicado'" class="event-edit-soldout"><input v-model="eventDraft.soldOut" type="checkbox" /> Marcar como sold out</label></div>
              <p>Solo se guarda en este navegador. Publicar o marcar sold out aquí no actualiza otros dispositivos.</p>
              <div class="new-event-actions"><button type="button" @click="adminTab='events'; editingEventId=null">Cancelar</button><button class="admin-primary" type="submit"><Check :size="17" /> Guardar cambios</button></div>
            </form></div><aside class="new-event-preview"><span>✳ MAMBA SUNSET CLUB / VISTA PREVIA</span><div class="new-event-art"><img v-if="eventDraft.poster" :src="eventDraft.poster" alt="Vista previa del cartel" /><div v-else><Sparkles :size="44" /><strong>{{ eventDraft.name }}</strong></div></div><strong>{{ eventDraft.name }}</strong><small>{{ dateText(eventDraft.date) }} · {{ eventDraft.time }} · {{ eventDraft.soldOut && eventDraft.status==='Publicado' ? 'Sold out' : eventDraft.status }}</small></aside></div>
          </template>
          <template v-if="adminTab === 'newEvent'">
            <button class="back-link admin-back-link" @click="adminTab='events'"><ArrowLeft :size="16" /> Volver a eventos</button>
            <div class="admin-title-row"><div><div class="admin-overline">AGENDA / CREACIÓN</div><h1>Una nueva fecha<span class="period">.</span></h1><p>Prepara el cartel, define el momento y deja que empiece la historia.</p></div></div>
            <div class="new-event-layout"><div class="admin-card new-event-panel"><div class="card-head"><div><span class="admin-overline">NUEVO EVENTO</span><h2>Los detalles de la noche</h2></div><Sparkles :size="21" /></div><form class="new-event-form" @submit.prevent="createEvent"><label>Nombre del evento<input v-model="newEvent.name" placeholder="Ej. Golden Hour Sessions" required maxlength="80" /></label><div class="new-event-fields"><label>Fecha<input v-model="newEvent.date" type="date" required /></label><label>Hora<input v-model="newEvent.time" type="time" /></label></div><label>Descripción breve<input v-model="newEvent.subtitle" placeholder="Una noche para recordar" maxlength="120" /></label><label class="poster-upload"><ImagePlus :size="17" /> {{ newEvent.poster ? 'Cambiar cartel' : 'Subir cartel del evento' }}<input type="file" accept="image/*" @change="uploadImage($event.target.files[0],newEvent); $event.target.value=''" /></label><p>El cartel cargado y los cambios se guardan en este navegador.</p><div class="new-event-actions"><button type="button" @click="adminTab='events'">Cancelar</button><button class="admin-primary" type="submit"><Plus :size="17" /> Crear evento</button></div></form></div><aside class="new-event-preview"><span>✳ MAMBA SUNSET CLUB / PRÓXIMAMENTE</span><div class="new-event-art"><img v-if="newEvent.poster" :src="newEvent.poster" alt="Vista previa del cartel" /><div v-else><Sparkles :size="44" /><strong>{{ newEvent.name || 'Tu próxima historia' }}</strong><small>{{ newEvent.date ? dateText(newEvent.date) : 'UNA NUEVA FECHA' }}</small></div></div><strong>{{ newEvent.name || 'Tu evento empieza aquí' }}</strong><small>{{ newEvent.date ? dateText(newEvent.date) : 'Elige una fecha' }} · {{ newEvent.time }}</small></aside></div>
          </template>
          <template v-if="adminTab === 'finances'">
            <div class="admin-title-row"><div><div class="admin-overline">MAMBA / INTELIGENCIA DE EVENTOS</div><h1>Finanzas & pulso<span class="period">.</span></h1><p>Compara eventos, descubre qué mesas rinden más y mide el alcance de tu equipo.</p></div></div>
            <div class="finance-disclaimer"><CircleHelp :size="18" /><span>Importes y costos ilustrativos de esta versión local. No representan cobros ni gastos reales; las cifras de ocupación incluyen mesas de muestra.</span></div>
            <div class="finance-kpis"><div class="admin-card"><span>MONTO DE RESERVAS</span><strong>{{ currency(financeTotal) }}</strong><small>{{ store.reservations.filter(r=>r.status==='Confirmada').length }} reservas confirmadas</small></div><div class="admin-card"><span>MARGEN ESTIMADO</span><strong>{{ currency(financeStats.reduce((sum,s)=>sum+(s.profit || 0),0)) }}</strong><small>Solo eventos con costo cargado</small></div><div class="admin-card"><span>ASISTENCIA REGISTRADA</span><strong>{{ store.attendance.length }}<small> / {{ totalGuests }}</small></strong><small>Ingresos / invitados en lista</small></div><div class="admin-card"><span>LISTAS CONFIRMADAS</span><strong>{{ store.reservations.filter(r=>r.guestListConfirmed).length }}<small> / {{ store.reservations.length }}</small></strong><small>Mesas listas para enviar QR</small></div></div>
            <div class="finance-main-grid"><section class="admin-card"><div class="card-head"><div><span class="admin-overline">COMPARATIVA</span><h2>Montos por evento</h2></div><CreditCard :size="21" /></div><div class="finance-chart"><div v-for="stat in financeStats" :key="stat.event.id" class="finance-chart-row"><div><strong>{{ stat.event.name }}</strong><small>{{ stat.reservations }} reservas · {{ stat.occupancy }}% ocupación ilustrativa</small></div><div class="finance-bar-track"><span :style="{ width: (stat.amount/financeMaxAmount*100) + '%' }"></span></div><strong>{{ currency(stat.amount) }}</strong></div></div></section><section class="admin-card"><div class="card-head"><div><span class="admin-overline">RANKING</span><h2>Eventos más rentables</h2></div><Sparkles :size="21" /></div><div v-if="!mostProfitable.length" class="empty-state"><CreditCard :size="27" /><strong>Agrega costos estimados para comparar márgenes</strong></div><div v-else class="finance-rank"><div v-for="(stat,index) in mostProfitable" :key="stat.event.id"><span>{{ String(index+1).padStart(2,'0') }}</span><div><strong>{{ stat.event.name }}</strong><small>Reservas {{ currency(stat.amount) }} · Costo {{ currency(stat.costs) }}</small></div><b :class="{negative:stat.profit<0}">{{ currency(stat.profit) }}</b></div></div></section></div>
            <section class="admin-card finance-compare"><div class="card-head"><div><span class="admin-overline">CARA A CARA</span><h2>Comparar dos eventos</h2></div><ArrowRight :size="21" /></div><div class="finance-compare-select"><label>Evento A<select v-model="financeFirstId"><option v-for="item in store.events" :key="item.id" :value="item.id">{{ item.name }}</option></select></label><span>VS</span><label>Evento B<select v-model="financeSecondId"><option v-for="item in store.events" :key="item.id" :value="item.id">{{ item.name }}</option></select></label></div><div v-if="financeFirst && financeSecond" class="finance-compare-body"><div v-for="metric in [{label:'Monto de reservas',key:'amount',format:currency},{label:'Margen estimado',key:'profit',format:v=>v===null?'Sin costo':currency(v)},{label:'Mesas reservadas',key:'reservations',format:v=>String(v)},{label:'Invitados',key:'guests',format:v=>String(v)},{label:'Ingresos registrados',key:'entries',format:v=>String(v)},{label:'Ocupación ilustrativa',key:'occupancy',format:v=>v+'%'}]" :key="metric.key"><strong>{{ metric.format(financeFirst[metric.key]) }}</strong><span>{{ metric.label }}</span><strong>{{ metric.format(financeSecond[metric.key]) }}</strong></div></div></section>
            <div class="finance-main-grid"><section class="admin-card"><div class="card-head"><div><span class="admin-overline">EQUIPO / ALCANCE</span><h2>Relas con más alcance</h2></div><Users :size="21" /></div><div class="finance-rank"><div v-for="(stat,index) in topRelas" :key="stat.rep.id"><span>{{ String(index+1).padStart(2,'0') }}</span><div><strong>{{ stat.rep.name }}</strong><small>{{ stat.bookings }} mesas · {{ stat.attendance }} ingresos registrados</small></div><b>{{ stat.reach }} invitados</b></div></div></section><section class="admin-card"><div class="card-head"><div><span class="admin-overline">PUERTA / MOVIMIENTO</span><h2>Eventos con más asistencia</h2></div><ScanLine :size="21" /></div><div class="finance-rank"><div v-for="(stat,index) in mostAttended" :key="stat.event.id"><span>{{ String(index+1).padStart(2,'0') }}</span><div><strong>{{ stat.event.name }}</strong><small>{{ stat.guests }} invitados en lista</small></div><b>{{ stat.entries }} ingresos</b></div></div></section></div>
            <section class="admin-card"><div class="card-head"><div><span class="admin-overline">PRESUPUESTO POR FECHA</span><h2>Costos estimados</h2></div><CreditCard :size="21" /></div><div class="finance-budget-list"><label v-for="stat in financeStats" :key="stat.event.id"><span>{{ stat.event.name }}<small>Margen: {{ stat.profit===null?'Sin costo cargado':currency(stat.profit) }}</small></span><span>Bs <input v-model.number="stat.event.costs" type="number" min="0" step="10" :aria-label="'Costo estimado de '+stat.event.name" placeholder="Sin costo" /></span></label></div></section>
          </template>
          <template v-if="adminTab === 'reservations'">
            <template v-if="reservationStage==='choose'">
              <div class="admin-title-row"><div><div class="admin-overline">OPERACIONES / MESAS</div><h1>Reservas por evento<span class="period">.</span></h1><p>Elige la fecha para gestionar sus mesas, invitados e invitaciones. Hay {{ store.reservations.filter(r=>r.sample).length }} reservas de muestra distribuidas entre los tres eventos.</p></div><div class="reservation-title-actions"><button v-if="missingSamples.length" class="admin-secondary" @click="loadSampleData"><Sparkles :size="16" /> Cargar {{ missingSamples.length }} ejemplos</button><button class="admin-primary" @click="scrollEvents"><Plus :size="17" /> Nueva reserva</button></div></div>
               <div class="attendance-event-grid"><button v-for="item in store.events" :key="item.id" class="attendance-event-card" @click="selectReservationEvent(item.id)"><img v-if="item.poster" :src="item.poster" :alt="'Cartel de '+item.name" /><span><small>{{ dateText(item.date) }} · {{ item.time }}</small><strong>{{ item.name }}</strong><span>{{ store.reservations.filter(r=>r.eventId===item.id && r.status!=='Cancelada').length }} mesas activas · {{ store.reservations.filter(r=>r.eventId===item.id && r.status!=='Cancelada' && r.guestListConfirmed).length }} listas confirmadas <ArrowRight :size="17" /></span></span></button></div>
            </template>
            <template v-else>
              <button class="back-link admin-back-link" @click="reservationStage='choose'; adminEventFilter=''"><ArrowLeft :size="16" /> Elegir otro evento</button>
               <div class="admin-title-row"><div><div class="admin-overline">RESERVAS / {{ store.events.find(e=>e.id===adminEventFilter)?.name }}</div><h1>Mesas & invitados<span class="period">.</span></h1><p>{{ dateText(store.events.find(e=>e.id===adminEventFilter)?.date) }} · {{ eventReservations.filter(r=>r.status!=='Cancelada').length }} mesas activas · {{ eventReservations.filter(r=>r.guestListConfirmed && r.status!=='Cancelada').length }} listas confirmadas.</p></div><button class="admin-primary" @click="openEvent(adminEventFilter)"><Plus :size="17" /> Nueva reserva</button></div>
              <div class="admin-subnav"><button :class="{active:reservationView==='reservations'}" @click="reservationView='reservations'"><Ticket :size="16" /> Reservas</button><button :class="{active:reservationView==='guests'}" @click="reservationView='guests'"><Users :size="16" /> Listas por mesa</button><button :class="{active:reservationView==='qr'}" @click="reservationView='qr'; generateQrs()"><QrCode :size="16" /> Invitaciones por mesa</button></div>
               <section v-if="reservationView==='reservations' && movingReservation" class="admin-card reservation-move" id="reservation-move" aria-label="Mover reserva de mesa">
                 <div class="card-head"><div><h2>Mover mesa de {{ movingReservation.name }}</h2><p>Mesa actual {{ movingReservation.table.id }} · selecciona una mesa libre en el mapa 3D.</p></div><button class="admin-secondary" @click="closeMove">Cerrar <X :size="16" /></button></div>
                 <div class="reservation-move-layout"><iframe ref="moveMapFrame" title="Mapa 3D para elegir la nueva mesa" src="/map.html" allow="webgl"></iframe><div class="reservation-move-details">
                   <strong>{{ moveTable ? `Mesa ${moveTable.id}` : 'Elige una mesa' }}</strong>
                   <p v-if="!moveMapReady">Cargando mapa 3D…</p>
                   <p v-else-if="!moveTable">Toca una mesa para ver disponibilidad, capacidad y precio.</p>
                   <template v-else><p>{{ moveTable.zone }} · {{ typeName[typeOf(moveTable)] }} · {{ capacity[typeOf(moveTable)] }} personas</p><p>Nuevo importe ilustrativo: <strong>{{ currency(movingEvent?.prices[typeOf(moveTable)]) }}</strong></p>
                     <p v-if="String(moveTable.id)===String(movingReservation.table.id)">Esta es la mesa actual.</p>
                     <p v-else-if="movingOccupiedIds.includes(String(moveTable.id))">Esta mesa está ocupada.</p>
                     <p v-else-if="!moveGuestsFit">La lista de invitados supera la capacidad de esta mesa.</p>
                     <p v-else>Al moverla, tendrás que confirmar de nuevo la lista: las invitaciones anteriores dejarán de servir.</p>
                   </template>
                   <button class="admin-primary" :disabled="!moveTable || !moveMapReady || !moveGuestsFit || movingOccupiedIds.includes(String(moveTable?.id)) || String(moveTable?.id)===String(movingReservation.table.id)" @click="saveMove">Confirmar cambio de mesa <ArrowRight :size="16" /></button>
                 </div></div>
               </section>
               <div v-if="reservationView==='reservations'" class="admin-card reservations-card">
                 <div class="reservations-toolbar"><div class="search-box"><Search :size="18" /><input v-model="search" type="search" aria-label="Buscar reservas por titular o mesa" placeholder="Buscar por titular o mesa..." /></div><span>{{ filteredReservations.length }} reservas</span></div>
                 <div v-if="!filteredReservations.length" class="empty-state"><Ticket :size="30" /><strong>{{ search ? 'No encontramos resultados' : 'Todavía no hay reservas para este evento' }}</strong></div>
                 <div v-else class="reservation-list">
                   <article v-for="r in filteredReservations" :key="r.id" class="reservation-item">
                     <div class="reservation-top"><div class="reservation-avatar">{{ r.name.charAt(0).toUpperCase() }}</div><div class="reservation-person"><strong>{{ r.name }} <small v-if="r.sample">· MUESTRA</small></strong><small>{{ r.id }} · {{ r.phone }}</small></div><span class="status" :class="r.status==='Confirmada'?'confirmed':r.status==='Cancelada'?'cancelled':'pending'">{{ r.status }}</span></div>
                     <div class="reservation-facts"><span><MapPin :size="15" /> Mesa {{ r.table.id }} · {{ typeName[typeOf(r.table)] }}</span><span><Users :size="15" /> {{ r.guests.length }}/{{ r.capacity }} invitados</span><span><CreditCard :size="15" /> {{ currency(r.price) }}</span><span :class="r.guestListConfirmed ? 'list-ready' : 'list-waiting'">{{ r.guestListConfirmed ? 'Lista confirmada' : 'Lista por confirmar' }}</span></div>
                     <div class="reservation-actions"><span>Rela: {{ store.reps.find(rep=>rep.id===r.repId)?.name || 'Sin asignar' }}</span><div>
                       <button v-if="r.status!=='Cancelada'" @click="guestMode=r.id"><Users :size="15" /> {{ r.guestListConfirmed ? 'Ver lista' : 'Confirmar lista' }}</button>
                       <button v-if="r.status==='Pendiente'" class="action-confirm" @click="confirmReservation(r)"><Check :size="15" /> Actualizar reserva anterior</button>
                       <button v-if="r.status!=='Cancelada'" :disabled="store.attendance.some(entry=>entry.reservationId===r.id) || store.events.find(e=>e.id===r.eventId)?.soldOut" @click="beginMove(r)"><MapPin :size="15" /> Mover mesa</button>
                       <button v-if="r.status!=='Cancelada'" class="action-cancel" :disabled="store.attendance.some(entry=>entry.reservationId===r.id)" @click="cancelReservationId=cancelReservationId===r.id?null:r.id"><Ban :size="15" /> Cancelar</button>
                     </div></div>
                     <p v-if="r.status!=='Cancelada' && store.attendance.some(entry=>entry.reservationId===r.id)" class="reservation-hint">Esta reserva ya tiene ingresos registrados; no se puede mover ni cancelar.</p>
                     <div v-if="cancelReservationId===r.id" class="reservation-confirm"><p>¿Cancelar la reserva de {{ r.name }}? Se desactivarán sus invitaciones y la mesa quedará libre.</p><button @click="cancelReservationId=null">Conservar reserva</button><button class="action-cancel" @click="cancelReservation(r)">Sí, cancelar reserva</button></div>
                   </article>
                 </div>
               </div>
              <div v-if="reservationView==='guests' || reservationView==='qr'">
                <p class="admin-section-note">{{ reservationView==='guests' ? 'Busca una mesa o el nombre de quien reservó. Abre una mesa para revisar su lista.' : 'Busca una mesa o el nombre de quien reservó. Abre una mesa para ver sus invitaciones.' }}</p>
                <div class="table-search-bar"><div class="search-box"><Search :size="18" /><input v-model="tableSearch" type="search" placeholder="Buscar mesa o titular de la reserva..." aria-label="Buscar por mesa o persona que reservó" /></div><span>{{ visibleTableGroups.length }} {{ visibleTableGroups.length===1 ? 'mesa' : 'mesas' }}</span></div>
                <div v-if="!visibleTableGroups.length" class="admin-card empty-state"><Search :size="28" /><strong>{{ tableSearch ? 'No encontramos mesas con esa búsqueda' : 'Aún no hay mesas reservadas para este evento' }}</strong></div>
                <div v-else class="table-accordion-list">
                  <section v-for="group in visibleTableGroups" :key="group.id" class="admin-card table-accordion">
                    <button class="table-accordion-toggle" :aria-expanded="openTableId===group.id" :aria-controls="'table-panel-'+reservationView+'-'+group.id" @click="toggleTable(group.id)">
                      <span class="table-accordion-number">MESA <strong>{{ group.id }}</strong></span>
                      <span class="table-accordion-owner">{{ group.reservations.map(r=>r.name).join(', ') }}</span>
                      <span class="table-accordion-meta">{{ reservationView==='guests' ? group.reservations.reduce((n,r)=>n+(r.guests || []).filter(Boolean).length,0)+' invitados' : group.reservations.filter(r=>r.guestListConfirmed).length+' listas confirmadas' }}</span>
                      <ChevronDown :size="19" class="table-accordion-chevron" />
                    </button>
                    <div v-if="openTableId===group.id" :id="'table-panel-'+reservationView+'-'+group.id" class="table-accordion-content">
                      <template v-if="reservationView==='guests'">
                        <div v-for="r in group.reservations" :key="r.id" class="table-group-body"><div class="table-owner"><strong>{{ r.name }}</strong><span :class="r.guestListConfirmed?'list-ready':'list-waiting'">{{ r.guestListConfirmed ? 'Confirmada' : 'Por confirmar' }}</span></div><ol v-if="r.guests.some(Boolean)"><li v-for="(name,i) in r.guests.filter(Boolean)" :key="i">{{ name }}<Check v-if="store.attendance.some(a=>a.reservationId===r.id && a.name===name)" :size="14" /></li></ol><p v-else>Aún no hay nombres en la mesa.</p><button class="admin-inline-action" @click="guestMode=r.id">{{ r.guestListConfirmed ? 'Editar lista' : 'Completar y confirmar lista' }} <ArrowRight :size="15" /></button></div>
                      </template>
                      <template v-else>
                        <div v-for="r in group.reservations" :key="r.id" class="qr-table-body"><strong>{{ r.name }}</strong><div v-if="!r.guestListConfirmed" class="qr-waiting"><Users :size="18" /> Confirma la lista de esta mesa para habilitar sus invitaciones. <button class="admin-inline-action" @click="guestMode=r.id">Ir a la lista <ArrowRight :size="14" /></button></div><div v-else class="qr-gallery"><article v-for="g in qrGuests.filter(g=>g.reservation.id===r.id)" :key="qrKey(g)" class="qr-guest-card"><img v-if="qrGallery[qrKey(g)]" :src="qrGallery[qrKey(g)]" :alt="'QR de '+g.name" /><button v-else @click="generateQrs"><QrCode :size="26" /> Generar QR</button><strong>{{ g.name }}</strong><small>Mesa {{ r.table.id }}</small><button class="admin-inline-action" @click="showInvite(r,g.index)">Ver y descargar <ArrowRight :size="14" /></button></article></div></div>
                      </template>
                    </div>
                  </section>
                </div>
              </div>
            </template>
          </template>
          <template v-if="adminTab === 'attendance'">
            <template v-if="attendanceStage==='choose'"><div class="admin-title-row"><div><div class="admin-overline">PUERTA / CONTROL DE ACCESO</div><h1>¿Qué evento es hoy<span class="period">?</span></h1><p>Primero selecciona la fecha. Después se abrirá su módulo de ingreso.</p></div></div><div class="attendance-event-grid"><button v-for="item in store.events" :key="item.id" class="attendance-event-card" @click="openAttendance(item.id)"><img v-if="item.poster" :src="item.poster" :alt="'Cartel de '+item.name" /><span><small>{{ dateText(item.date) }} · {{ item.time }}</small><strong>{{ item.name }}</strong><span>{{ store.reservations.filter(r=>r.eventId===item.id).length }} reservas · {{ store.attendance.filter(a=>a.eventId===item.id).length }} ingresos <ArrowRight :size="17" /></span></span></button></div></template>
            <template v-else><button class="back-link admin-back-link" @click="stopCamera(); attendanceStage='choose'; attendanceEventId=''"><ArrowLeft :size="16" /> Elegir otro evento</button><div class="admin-title-row"><div><div class="admin-overline">PUERTA / {{ store.events.find(e=>e.id===attendanceEventId)?.name }}</div><h1>Control de ingreso<span class="period">.</span></h1><p>{{ dateText(store.events.find(e=>e.id===attendanceEventId)?.date) }} · Escanea invitaciones de este evento.</p></div></div><div class="attendance-grid"><section class="admin-card attendance-scanner"><div class="card-head"><div><span class="admin-overline">LECTOR DE INVITACIONES</span><h2>Escanear ingreso</h2></div><ScanLine :size="22" /></div><div class="attendance-body"><div class="camera-box" :class="{ 'camera-on': cameraActive }"><video v-show="cameraActive" ref="cameraVideo" playsinline muted aria-label="Vista de la cámara para escanear QR"></video><div v-if="!cameraActive"><Camera :size="32" /><span>Apunta al QR de la invitación</span></div></div><button class="admin-primary" @click="cameraActive ? stopCamera() : startCamera()"><Camera :size="17" /> {{ cameraActive ? 'Cerrar cámara' : 'Abrir cámara' }}</button><p v-if="cameraError" class="form-error">{{ cameraError }}</p><form @submit.prevent="registerAttendance(scanInput)"><label>Escáner USB / lector tipo pistola<input v-model.trim="scanInput" placeholder="Escanea o pega el enlace de invitación" autocomplete="off" /></label><button class="admin-primary" type="submit"><Check :size="16" /> Registrar ingreso</button></form><small>La cámara requiere HTTPS o localhost. El lector USB funciona como teclado y envía el código con Enter.</small></div></section><section class="admin-card"><div class="card-head"><div><span class="admin-overline">REGISTRO POR EVENTO</span><h2>Ingresos <span>{{ attendanceEntries.length }}</span></h2></div><Users :size="21" /></div><div v-if="!attendanceEntries.length" class="empty-state"><ScanLine :size="29" /><strong>Sin ingresos registrados</strong><p>Escanea una invitación para comenzar.</p></div><div v-else class="attendance-list"><div v-for="entry in attendanceEntries" :key="entry.reservationId+':'+entry.index"><span class="attendance-check"><Check :size="16" /></span><div><strong>{{ entry.name }}</strong><small>Mesa {{ entry.tableId }} · {{ new Date(entry.at).toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'}) }}</small></div></div></div></section></div></template>
          </template>
          <template v-if="adminTab === 'blacklist'">
            <template v-if="blacklistStage === 'list'">
              <div class="admin-title-row"><div><div class="admin-overline">PUERTA / SEGURIDAD</div><h1>Lista negra<span class="period">.</span></h1><p>Bloqueos por WhatsApp para todos los eventos o solo una fecha. Se revisan al reservar y al ingresar.</p></div><div class="reservation-title-actions"><button v-if="missingBlacklistSamples.length" class="admin-secondary" @click="loadBlacklistSamples"><Sparkles :size="16" /> Cargar {{ missingBlacklistSamples.length }} ejemplos</button><button class="admin-primary" @click="blacklistStage='new'"><Plus :size="17" /> Nuevo bloqueo</button></div></div>
              <div class="admin-card"><div class="card-head"><div><span class="admin-overline">NÚMEROS RESTRINGIDOS</span><h2>{{ store.blacklist.length }} en lista</h2></div><Ban :size="21" /></div><div v-if="!store.blacklist.length" class="empty-state"><CheckCircle2 :size="30" /><strong>La lista está vacía</strong><p>Usa «Nuevo bloqueo» para agregar un número.</p></div><div v-else class="blacklist-list"><div v-for="entry in store.blacklist" :key="entry.id"><span class="blacklist-icon"><Ban :size="18" /></span><div><strong>{{ entry.phone || 'Número pendiente' }} <span v-if="entry.name">· {{ entry.name }}</span> <small v-if="entry.sample">MUESTRA</small></strong><small>{{ entry.eventId ? store.events.find(e=>e.id===entry.eventId)?.name || 'Evento no disponible' : 'Todos los eventos' }} · {{ entry.reason || 'Sin motivo registrado' }}</small><label v-if="!entry.phone" class="blacklist-legacy">Agregar número <input v-model="entry.phone" type="tel" placeholder="+591 70000000" /></label></div><button :aria-label="'Quitar '+(entry.phone || entry.name)+' de la lista negra'" @click="store.blacklist.splice(store.blacklist.findIndex(person=>person.id===entry.id),1); notify('Número retirado de la lista negra.')"><Trash2 :size="17" /> Quitar</button></div></div></div>
            </template>
            <template v-else>
              <button class="back-link admin-back-link" @click="blacklistStage='list'"><ArrowLeft :size="16" /> Volver a lista negra</button>
              <div class="admin-title-row"><div><div class="admin-overline">PUERTA / NUEVO BLOQUEO</div><h1>Restringir acceso<span class="period">.</span></h1><p>Indica el número y define si el bloqueo aplica a todas las fechas o solo a un evento.</p></div></div>
              <div class="admin-card form-card blacklist-new-panel"><div class="card-head"><div><span class="admin-overline">CONTROL DE ACCESO</span><h2>Nuevo bloqueo</h2></div><Ban :size="21" /></div><form class="admin-form blacklist-form" @submit.prevent="addBlacklist"><label>WhatsApp *<input v-model="blacklistPhone" type="tel" placeholder="+591 70000000" required maxlength="20" /></label><label>Nombre <span>(opcional)</span><input v-model="blacklistName" placeholder="Referencia para el equipo" maxlength="80" /></label><label>Evento<select v-model="blacklistEventId"><option value="">Todos los eventos</option><option v-for="item in store.events" :key="item.id" :value="item.id">{{ item.name }}</option></select></label><label>Motivo interno <span>(opcional)</span><input v-model="blacklistReason" placeholder="Solo visible para el equipo" maxlength="120" /></label><div class="blacklist-form-actions"><button type="button" class="admin-secondary" @click="blacklistStage='list'">Cancelar</button><button class="admin-primary" type="submit"><Ban :size="17" /> Bloquear número</button></div></form></div>
            </template>
          </template>
          <template v-if="adminTab === 'reps'">
            <template v-if="repStage==='list'">
              <div class="admin-title-row"><div><div class="admin-overline">EQUIPO / CONEXIONES</div><h1>Relacionadores<span class="period">.</span></h1><p>Organiza quién acompaña cada reserva.</p></div><button class="admin-primary" @click="repStage='new'"><Plus :size="17" /> Nuevo rela</button></div>
              <div class="section-heading-admin"><h2>Relacionadores activos <span>{{ store.reps.length }}</span></h2></div><div class="rep-list"><div v-for="rep in store.reps" :key="rep.id" class="admin-card rep-card"><div class="rep-avatar">{{ rep.name.charAt(0) }}</div><div><strong>{{ rep.name }}</strong><small>{{ rep.phone || 'Sin número' }} · {{ store.reservations.filter(r=>r.repId===rep.id).length }} reservas · Código: {{ rep.code }}</small></div><button :aria-label="'Eliminar a ' + rep.name" @click="store.reps.splice(store.reps.findIndex(x=>x.id===rep.id),1); notify('Relacionador eliminado.')"><Trash2 :size="17" /></button></div></div>
            </template>
            <template v-else>
              <button class="back-link admin-back-link" @click="repStage='list'"><ArrowLeft :size="16" /> Volver a relacionadores</button>
              <div class="admin-title-row"><div><div class="admin-overline">EQUIPO / NUEVO RELA</div><h1>Sumar al equipo<span class="period">.</span></h1><p>Registra su nombre y número de WhatsApp para identificarlo.</p></div></div>
              <div class="admin-card form-card rep-new-panel"><div class="card-head"><div><span class="admin-overline">NUEVO RELACIONADOR</span><h2>Datos de contacto</h2></div><Users :size="21" /></div><form class="admin-form rep-new-form" @submit.prevent="addRep"><label>Nombre completo *<input v-model="newRep" placeholder="Nombre y apellido" required maxlength="80" autocomplete="name" /></label><label>WhatsApp *<input v-model="newRepPhone" type="tel" placeholder="+591 70000000" required maxlength="20" autocomplete="tel" /></label><div class="blacklist-form-actions"><button type="button" class="admin-secondary" @click="repStage='list'">Cancelar</button><button class="admin-primary" type="submit"><Plus :size="17" /> Guardar rela</button></div></form></div>
            </template>
          </template>
           <footer class="admin-footer">MAMBA SUNSET CLUB · CONTROL ROOM <span>Datos locales · Sin pagos reales ni sincronización entre dispositivos</span></footer>
        </main>
      </div>
      <button v-if="mobileMenu" class="admin-backdrop" @click="mobileMenu=false" aria-label="Cerrar menú"></button>
    </div>

     <footer v-if="page !== 'admin' && page !== 'login'" class="site-footer"><div class="wrap footer-inner"><div><div class="footer-logo brand-with-mark"><img src="/mamba-mark.png" alt="" /><span class="brand-word">MAMBA</span></div><small>SUNSET CLUB</small></div><p>El lugar donde los mejores momentos<br />se convierten en historias.</p><div><button @click="scrollEvents">Eventos</button><button @click="openAdmin()">Control room</button></div></div><div class="wrap footer-bottom"><span>© 2026 MAMBA SUNSET CLUB</span><span>UNA EXPERIENCIA PARA RECORDAR ✳</span></div></footer>
    <div v-if="toast" class="toast"><CheckCircle2 :size="18" /> {{ toast }} <button @click="toast=''"><X :size="14" /></button></div>

     <div v-if="guestMode && currentGuestReservation" class="modal-backdrop" @click.self="guestMode=null"><div class="guest-modal" role="dialog" aria-modal="true" aria-label="Lista de invitados"><div class="modal-head"><div><div class="admin-overline">MESA {{ currentGuestReservation.table.id }} / {{ currentGuestReservation.id }}</div><h2>Lista de invitados</h2><p>{{ currentGuestReservation.name }} · {{ currentGuestReservation.guests.length }}/{{ currentGuestReservation.capacity }} invitados · {{ currentGuestReservation.guestListConfirmed ? 'Lista confirmada' : 'Por confirmar' }}</p></div><button @click="guestMode=null" aria-label="Cerrar"><X :size="20" /></button></div><div class="modal-body"><div class="guest-inputs"><label v-for="(_, index) in currentGuestReservation.guests" :key="index"><span>INVITADO {{ String(index+1).padStart(2,'0') }}</span><input v-model="currentGuestReservation.guests[index]" @input="currentGuestReservation.guestListConfirmed=false" placeholder="Nombre completo" maxlength="80" /><button aria-label="Quitar invitado" @click="currentGuestReservation.guests.splice(index,1); currentGuestReservation.guestListConfirmed=false"><X :size="17" /></button><button v-if="currentGuestReservation.guestListConfirmed && currentGuestReservation.guests[index]?.trim()" class="guest-qr-button" aria-label="Ver invitación QR" @click="showInvite(currentGuestReservation,index)"><QrCode :size="19" /></button></label></div><button class="add-button" :disabled="currentGuestReservation.guests.length>=currentGuestReservation.capacity" @click="currentGuestReservation.guests.push(''); currentGuestReservation.guestListConfirmed=false"><Plus :size="17" /> Agregar invitado <span>{{ currentGuestReservation.guests.length }} / {{ currentGuestReservation.capacity }}</span></button><div class="notice"><CircleHelp :size="18" /> {{ currentGuestReservation.guestListConfirmed ? 'Lista confirmada. Sus invitaciones ya están disponibles en este evento.' : 'Confirma la lista para activar las invitaciones QR de esta mesa.' }}</div></div><div class="modal-footer"><button class="admin-primary" @click="saveGuests(currentGuestReservation)">Confirmar lista <Check :size="16" /></button></div></div></div>
     <div v-if="inviteGuest && inviteReservation" class="modal-backdrop invite-overlay" @click.self="inviteGuest=null"><div class="invite-modal" role="dialog" aria-modal="true" aria-label="Invitación QR"><button class="invite-close" @click="inviteGuest=null" aria-label="Cerrar"><X :size="20" /></button><div class="brand-mark">M<span>✳</span>MBA</div><div class="admin-overline">INVITACIÓN PERSONAL</div><h2>{{ inviteReservation.guests[inviteGuest.index] }}</h2><p>{{ store.events.find(e=>e.id===inviteReservation.eventId)?.name }} · Mesa {{ inviteReservation.table.id }}</p><img v-if="inviteImage" :src="inviteImage" alt="Código QR de invitación" /><div v-else class="qr-loading">Generando QR…</div><small>El registro de ingreso funciona en este navegador. No hay sincronización entre dispositivos ni cobro real.</small><button class="admin-primary" @click="downloadInvite"><Download :size="17" /> Descargar QR</button></div></div>
  </div>
</template>
