<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const showDispatchModal = ref(false)
const selectedRequest = ref(null)
const dispatchQty = ref(1)
const dispatching = ref(false)

// STOCK NATIONAL
const stock = ref([
  { group: 'O-', units: 18, capacity: 150, critical: 30 },
  { group: 'O+', units: 142, capacity: 300, critical: 60 },
  { group: 'A+', units: 98, capacity: 250, critical: 50 },
  { group: 'A-', units: 22, capacity: 100, critical: 25 },
  { group: 'B+', units: 64, capacity: 180, critical: 35 },
  { group: 'B-', units: 11, capacity: 80, critical: 20 },
  { group: 'AB+', units: 31, capacity: 90, critical: 18 },
  { group: 'AB-', units: 6, capacity: 50, critical: 12 },
])

const stockLevel = (s) => {
  const pct = (s.units / s.capacity) * 100
  if (s.units <= s.critical)
    return { label: 'Critique', color: 'bg-red-500', text: 'text-red-600', bg: 'bg-red-50' }
  if (pct < 40)
    return { label: 'Faible', color: 'bg-orange-400', text: 'text-orange-600', bg: 'bg-orange-50' }
  return { label: 'Stable', color: 'bg-green-500', text: 'text-green-600', bg: 'bg-green-50' }
}

const criticalCount = computed(() => stock.value.filter((s) => s.units <= s.critical).length)
const totalUnits = computed(() => stock.value.reduce((sum, s) => sum + s.units, 0))

// HÔPITAUX PARTENAIRES
const hospitals = ref([
  {
    id: 1,
    name: 'Hôpital Général de Douala',
    city: 'Douala',
    activeRequests: 2,
    lastDispatch: 'Il y a 2h',
    status: 'Actif',
  },
  {
    id: 2,
    name: 'Clinique Saint-Luc',
    city: 'Douala',
    activeRequests: 1,
    lastDispatch: 'Il y a 5h',
    status: 'Actif',
  },
  {
    id: 3,
    name: 'Centre Médical Akwa',
    city: 'Douala',
    activeRequests: 0,
    lastDispatch: 'Hier',
    status: 'Actif',
  },
  {
    id: 4,
    name: 'Hôpital Laquintinie',
    city: 'Douala',
    activeRequests: 3,
    lastDispatch: 'Il y a 1h',
    status: 'Actif',
  },
  {
    id: 5,
    name: 'Hôpital Régional de Buea',
    city: 'Buea',
    activeRequests: 1,
    lastDispatch: 'Il y a 8h',
    status: 'Actif',
  },
  {
    id: 6,
    name: 'CHU Yaoundé',
    city: 'Yaoundé',
    activeRequests: 0,
    lastDispatch: '3 jours',
    status: 'Inactif',
  },
])

// DEMANDES À TRAITER (venant des hôpitaux)
const requests = ref([
  {
    id: 1,
    hospital: 'Hôpital Général de Douala',
    blood: 'O-',
    quantity: 3,
    level: 'URGENT',
    createdAt: 'Il y a 5 min',
    status: 'En attente',
  },
  {
    id: 2,
    hospital: 'Hôpital Laquintinie',
    blood: 'AB-',
    quantity: 2,
    level: 'URGENT',
    createdAt: 'Il y a 18 min',
    status: 'En attente',
  },
  {
    id: 3,
    hospital: 'Clinique Saint-Luc',
    blood: 'A+',
    quantity: 4,
    level: 'PRIORITÉ',
    createdAt: 'Il y a 40 min',
    status: 'En attente',
  },
  {
    id: 4,
    hospital: 'Hôpital Régional de Buea',
    blood: 'B+',
    quantity: 1,
    level: 'NORMAL',
    createdAt: 'Il y a 1h',
    status: 'En attente',
  },
  {
    id: 5,
    hospital: 'Hôpital Laquintinie',
    blood: 'O+',
    quantity: 2,
    level: 'PRIORITÉ',
    createdAt: 'Il y a 2h',
    status: 'Dispatché',
  },
])

const pendingRequests = computed(() => requests.value.filter((r) => r.status === 'En attente'))

const levelStyle = (l) => {
  if (l === 'URGENT') return 'bg-red-100 text-red-600'
  if (l === 'PRIORITÉ') return 'bg-orange-100 text-orange-600'
  return 'bg-green-100 text-green-600'
}

function availableUnits(group) {
  const s = stock.value.find((s) => s.group === group)
  return s ? s.units : 0
}

function openDispatch(req) {
  selectedRequest.value = req
  dispatchQty.value = Math.min(req.quantity, availableUnits(req.blood)) || 1
  showDispatchModal.value = true
}

function closeDispatch() {
  showDispatchModal.value = false
  selectedRequest.value = null
}

async function confirmDispatch() {
  dispatching.value = true
  await new Promise((r) => setTimeout(r, 1200))

  const stockEntry = stock.value.find((s) => s.group === selectedRequest.value.blood)
  if (stockEntry) stockEntry.units = Math.max(0, stockEntry.units - dispatchQty.value)

  const req = requests.value.find((r) => r.id === selectedRequest.value.id)
  if (req) req.status = 'Dispatché'

  dispatching.value = false
  closeDispatch()
}
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg overflow-hidden"
          >
            <img src="../../assets/icons/img.png" alt="" class="w-full h-full object-cover" />
          </div>
          <div>
            <h1 class="text-xl font-black text-gray-900">ShareBlood</h1>
            <p class="text-xs text-gray-500">CNTS — Centre National de Transfusion Sanguine</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div
            class="hidden md:flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl font-semibold text-sm"
          >
            🚨 {{ criticalCount }} groupe{{ criticalCount > 1 ? 's' : '' }} en stock critique
          </div>
          <div
            class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600 font-bold"
          >
            CN
          </div>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section class="bg-gradient-to-br from-green-900 via-green-700 to-green-500 text-white">
      <div class="max-w-7xl mx-auto px-6 py-14 grid lg:grid-cols-3 gap-6 items-center">
        <div class="lg:col-span-2">
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur mb-6"
          >
            <span class="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
            <span class="text-sm font-medium">Réseau national actif — Cameroun</span>
          </div>

          <h1 class="text-4xl md:text-5xl font-black leading-tight">
            Coordination nationale du sang 🇨🇲
          </h1>

          <p class="mt-6 text-green-100 text-lg leading-relaxed max-w-xl">
            Supervisez les stocks, gérez les demandes des hôpitaux partenaires et dispatchez les
            poches de sang en temps réel.
          </p>
        </div>

        <!-- Quick stat card -->
        <div class="bg-white rounded-[28px] p-7 text-gray-800 shadow-2xl">
          <p class="text-gray-500 text-sm">Stock total disponible</p>
          <h2 class="text-5xl font-black text-green-600 mt-2">{{ totalUnits }}</h2>
          <p class="text-gray-400 text-sm mt-1">poches dans le réseau</p>
          <div class="grid grid-cols-2 gap-3 mt-6">
            <div class="bg-gray-100 rounded-2xl p-3 text-center">
              <p class="text-xl font-black text-gray-800">{{ hospitals.length }}</p>
              <p class="text-xs text-gray-500">Hôpitaux</p>
            </div>
            <div class="bg-red-50 rounded-2xl p-3 text-center">
              <p class="text-xl font-black text-red-600">{{ pendingRequests.length }}</p>
              <p class="text-xs text-gray-500">À traiter</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <!-- STOCK NATIONAL -->
      <section>
        <div class="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <h2 class="text-3xl font-black text-gray-800">Stock national de sang</h2>
            <p class="text-gray-500 mt-1">Niveau actuel par groupe sanguin.</p>
          </div>
          <span
            v-if="criticalCount > 0"
            class="bg-red-100 text-red-600 px-4 py-2 rounded-xl font-bold text-sm"
          >
            ⚠️ {{ criticalCount }} en seuil critique
          </span>
        </div>

        <div class="grid md:grid-cols-4 gap-5">
          <div
            v-for="s in stock"
            :key="s.group"
            :class="[
              'rounded-[24px] border p-6',
              stockLevel(s).bg,
              s.units <= s.critical ? 'border-red-200' : 'border-gray-100',
            ]"
          >
            <div class="flex items-center justify-between mb-3">
              <span class="text-2xl font-black text-gray-800">{{ s.group }}</span>
              <span
                :class="[
                  'text-xs font-bold px-2 py-1 rounded-full',
                  stockLevel(s).text,
                  stockLevel(s).bg,
                ]"
              >
                {{ stockLevel(s).label }}
              </span>
            </div>

            <p class="text-3xl font-black text-gray-900">{{ s.units }}</p>
            <p class="text-xs text-gray-400 mb-3">poches / {{ s.capacity }} capacité</p>

            <div class="h-2.5 bg-white rounded-full overflow-hidden">
              <div
                :class="['h-full rounded-full transition-all', stockLevel(s).color]"
                :style="{ width: `${Math.min((s.units / s.capacity) * 100, 100)}%` }"
              ></div>
            </div>
          </div>
        </div>
      </section>

      <!-- DEMANDES À DISPATCHER -->
      <section>
        <div class="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <h2 class="text-3xl font-black text-gray-800">Demandes à traiter</h2>
            <p class="text-gray-500 mt-1">Validez et dispatchez les poches vers les hôpitaux.</p>
          </div>
          <span class="bg-green-100 text-green-600 px-4 py-2 rounded-xl font-bold text-sm">
            {{ pendingRequests.length }} en attente
          </span>
        </div>

        <div class="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
          <div
            v-for="(r, i) in requests"
            :key="r.id"
            :class="[
              'flex flex-wrap items-center gap-4 p-6',
              i !== requests.length - 1 ? 'border-b border-gray-50' : '',
            ]"
          >
            <!-- Blood -->
            <div class="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
              <span class="text-xl font-black text-red-600">{{ r.blood }}</span>
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-[180px]">
              <p class="font-bold text-gray-900">{{ r.hospital }}</p>
              <p class="text-sm text-gray-400">
                {{ r.quantity }} poche{{ r.quantity > 1 ? 's' : '' }} · {{ r.createdAt }}
              </p>
            </div>

            <!-- Level -->
            <span :class="['text-xs font-bold px-3 py-1.5 rounded-full', levelStyle(r.level)]">{{
              r.level
            }}</span>

            <!-- Stock available hint -->
            <span class="text-xs text-gray-400 hidden md:inline">
              Stock dispo: <strong class="text-gray-700">{{ availableUnits(r.blood) }}</strong>
            </span>

            <!-- Action -->
            <button
              v-if="r.status === 'En attente'"
              @click="openDispatch(r)"
              class="bg-green-600 hover:bg-green-700 transition text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow shrink-0"
            >
              🚚 Dispatcher
            </button>
            <span
              v-else
              class="bg-gray-100 text-gray-400 px-4 py-2 rounded-xl font-semibold text-sm shrink-0"
            >
              ✓ Dispatché
            </span>
          </div>
        </div>
      </section>

      <!-- HÔPITAUX PARTENAIRES -->
      <section>
        <div class="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <h2 class="text-3xl font-black text-gray-800">Hôpitaux partenaires</h2>
            <p class="text-gray-500 mt-1">Réseau des établissements connectés à ShareBlood.</p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="h in hospitals"
            :key="h.id"
            class="bg-white rounded-[24px] border border-gray-100 shadow-sm hover:shadow-lg transition p-6"
          >
            <div class="flex items-start justify-between mb-4">
              <div
                class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl shrink-0"
              >
                🏥
              </div>
              <span
                :class="[
                  'text-xs font-bold px-2.5 py-1 rounded-full',
                  h.status === 'Actif'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-gray-100 text-gray-400',
                ]"
                >{{ h.status }}</span
              >
            </div>

            <h3 class="font-black text-gray-900 leading-tight">{{ h.name }}</h3>
            <p class="text-sm text-gray-400 mt-1">📍 {{ h.city }}</p>

            <div class="grid grid-cols-2 gap-3 mt-5">
              <div class="bg-gray-50 rounded-xl p-3 text-center">
                <p
                  :class="[
                    'text-xl font-black',
                    h.activeRequests > 0 ? 'text-red-500' : 'text-gray-700',
                  ]"
                >
                  {{ h.activeRequests }}
                </p>
                <p class="text-xs text-gray-400">demandes actives</p>
              </div>
              <div class="bg-gray-50 rounded-xl p-3 text-center">
                <p class="text-xs font-bold text-gray-600 leading-tight">{{ h.lastDispatch }}</p>
                <p class="text-xs text-gray-400">dernier envoi</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- MODAL DISPATCH -->
    <Transition name="modal">
      <div
        v-if="showDispatchModal && selectedRequest"
        class="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
      >
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeDispatch"></div>

        <div class="relative bg-white rounded-[32px] w-full max-w-md shadow-2xl p-8 z-10">
          <button
            @click="closeDispatch"
            class="absolute top-5 right-5 w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center text-gray-500 font-bold"
          >
            ✕
          </button>

          <div
            class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-2xl mb-5"
          >
            🚚
          </div>
          <h2 class="text-2xl font-black text-gray-900">Dispatcher des poches</h2>
          <p class="text-gray-500 mt-2 text-sm">
            Vers <span class="font-bold text-gray-800">{{ selectedRequest.hospital }}</span>
          </p>

          <!-- Blood + stock -->
          <div class="bg-red-50 rounded-2xl p-5 flex items-center justify-between my-6">
            <div>
              <p class="text-sm text-gray-500">Groupe demandé</p>
              <p class="text-4xl font-black text-red-600 mt-1">{{ selectedRequest.blood }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-500">Stock disponible</p>
              <p class="text-2xl font-black text-gray-800 mt-1">
                {{ availableUnits(selectedRequest.blood) }}
              </p>
            </div>
          </div>

          <!-- Quantity selector -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-3"
              >Quantité à dispatcher</label
            >
            <div class="flex items-center justify-center gap-6">
              <button
                @click="dispatchQty > 1 && dispatchQty--"
                class="w-12 h-12 rounded-xl bg-gray-100 hover:bg-green-100 hover:text-green-600 transition text-xl font-black"
              >
                −
              </button>
              <span class="text-4xl font-black text-green-600 w-16 text-center">{{
                dispatchQty
              }}</span>
              <button
                @click="
                  dispatchQty <
                    Math.min(selectedRequest.quantity, availableUnits(selectedRequest.blood)) &&
                  dispatchQty++
                "
                class="w-12 h-12 rounded-xl bg-gray-100 hover:bg-green-100 hover:text-green-600 transition text-xl font-black"
              >
                +
              </button>
            </div>
            <p class="text-center text-xs text-gray-400 mt-2">
              Demande initiale : {{ selectedRequest.quantity }} poche{{
                selectedRequest.quantity > 1 ? 's' : ''
              }}
            </p>
          </div>

          <button
            @click="confirmDispatch"
            :disabled="dispatching"
            class="w-full mt-7 bg-green-600 hover:bg-green-700 disabled:opacity-70 transition text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-200 flex items-center justify-center gap-2"
          >
            <span
              v-if="dispatching"
              class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
            ></span>
            <span>{{
              dispatching
                ? 'Envoi en cours...'
                : `Confirmer l'envoi de ${dispatchQty} poche${dispatchQty > 1 ? 's' : ''}`
            }}</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.animate-spin {
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
