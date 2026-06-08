<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const searchQuery = ref('')
const selectedStatus = ref('Tous')
const selectedBlood = ref('Tous')
const selectedLevel = ref('Tous')
const selectedRequest = ref(null)
const showModal = ref(false)

const statusFilters = ['Tous', 'En attente', 'En cours', 'Couvert', 'Expiré']
const bloodGroups = ['Tous', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const levelFilters = ['Tous', 'URGENT', 'PRIORITÉ', 'NORMAL']

const requests = ref([
  {
    id: 1,
    blood: 'O-',
    quantity: 3,
    received: 2,
    level: 'URGENT',
    status: 'En cours',
    respondents: 2,
    createdAt: '08 Jun 2026, 09:14',
    service: 'Chirurgie',
    note: 'Accident de la route — patient critique',
  },
  {
    id: 2,
    blood: 'A+',
    quantity: 2,
    received: 2,
    level: 'PRIORITÉ',
    status: 'Couvert',
    respondents: 3,
    createdAt: '08 Jun 2026, 07:52',
    service: 'Maternité',
    note: 'Hémorragie post-partum',
  },
  {
    id: 3,
    blood: 'B+',
    quantity: 1,
    received: 0,
    level: 'NORMAL',
    status: 'En attente',
    respondents: 0,
    createdAt: '07 Jun 2026, 18:30',
    service: 'Pédiatrie',
    note: '',
  },
  {
    id: 4,
    blood: 'AB+',
    quantity: 4,
    received: 4,
    level: 'URGENT',
    status: 'Couvert',
    respondents: 5,
    createdAt: '07 Jun 2026, 14:10',
    service: 'Réanimation',
    note: 'Polytraumatisé — urgence absolue',
  },
  {
    id: 5,
    blood: 'O+',
    quantity: 2,
    received: 0,
    level: 'PRIORITÉ',
    status: 'Expiré',
    respondents: 0,
    createdAt: '06 Jun 2026, 11:00',
    service: 'Cardiologie',
    note: '',
  },
  {
    id: 6,
    blood: 'A-',
    quantity: 1,
    received: 1,
    level: 'NORMAL',
    status: 'Couvert',
    respondents: 1,
    createdAt: '06 Jun 2026, 08:45',
    service: 'Oncologie',
    note: 'Transfusion planifiée',
  },
  {
    id: 7,
    blood: 'B-',
    quantity: 3,
    received: 1,
    level: 'URGENT',
    status: 'En cours',
    respondents: 1,
    createdAt: '05 Jun 2026, 22:18',
    service: 'Urgences',
    note: "Victime d'incendie",
  },
  {
    id: 8,
    blood: 'O-',
    quantity: 2,
    received: 0,
    level: 'NORMAL',
    status: 'En attente',
    respondents: 0,
    createdAt: '05 Jun 2026, 16:00',
    service: 'Neurochirurgie',
    note: '',
  },
  {
    id: 9,
    blood: 'AB-',
    quantity: 1,
    received: 1,
    level: 'PRIORITÉ',
    status: 'Couvert',
    respondents: 2,
    createdAt: '04 Jun 2026, 10:30',
    service: 'Traumatologie',
    note: '',
  },
])

const statusStyle = (s) => {
  if (s === 'Couvert') return { badge: 'bg-green-100 text-green-600', dot: 'bg-green-500' }
  if (s === 'En cours') return { badge: 'bg-orange-100 text-orange-600', dot: 'bg-orange-400' }
  if (s === 'En attente') return { badge: 'bg-red-100 text-red-500', dot: 'bg-red-400' }
  return { badge: 'bg-gray-100 text-gray-400', dot: 'bg-gray-300' }
}

const levelStyle = (l) => {
  if (l === 'URGENT') return 'bg-red-100 text-red-600'
  if (l === 'PRIORITÉ') return 'bg-orange-100 text-orange-600'
  return 'bg-blue-100 text-blue-600'
}

const filtered = computed(() =>
  requests.value.filter((r) => {
    const matchStatus = selectedStatus.value === 'Tous' || r.status === selectedStatus.value
    const matchBlood = selectedBlood.value === 'Tous' || r.blood === selectedBlood.value
    const matchLevel = selectedLevel.value === 'Tous' || r.level === selectedLevel.value
    const matchSearch =
      r.blood.includes(searchQuery.value.toUpperCase()) ||
      r.service.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      r.note.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchStatus && matchBlood && matchLevel && matchSearch
  }),
)

const stats = computed(() => ({
  total: requests.value.length,
  enCours: requests.value.filter((r) => r.status === 'En cours').length,
  couvert: requests.value.filter((r) => r.status === 'Couvert').length,
  enAttente: requests.value.filter((r) => r.status === 'En attente').length,
}))

function openRequest(r) {
  selectedRequest.value = r
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedRequest.value = null
}

function cancelRequest(id) {
  const r = requests.value.find((r) => r.id === id)
  if (r) r.status = 'Expiré'
  closeModal()
}
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <button
            @click="router.push({ name: 'hospital-dashboard' })"
            class="w-10 h-10 rounded-2xl bg-gray-100 hover:bg-blue-100 hover:text-blue-600 transition flex items-center justify-center text-gray-600 font-bold text-lg"
          >
            ←
          </button>
          <div>
            <h1 class="text-xl font-black text-gray-900">Toutes les demandes</h1>
            <p class="text-xs text-gray-400">Hôpital Général de Douala</p>
          </div>
        </div>
        <button
          @click="router.push({ name: 'hospitalNewRequest' })"
          class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow"
        >
          ➕ Nouvelle demande
        </button>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-6 py-10 space-y-8">
      <!-- STATS -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-xl shrink-0"
          >
            📋
          </div>
          <div>
            <p class="text-2xl font-black text-gray-900">{{ stats.total }}</p>
            <p class="text-sm text-gray-500">Total demandes</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-xl shrink-0"
          >
            ⏳
          </div>
          <div>
            <p class="text-2xl font-black text-orange-500">{{ stats.enCours }}</p>
            <p class="text-sm text-gray-500">En cours</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl shrink-0"
          >
            ✅
          </div>
          <div>
            <p class="text-2xl font-black text-green-600">{{ stats.couvert }}</p>
            <p class="text-sm text-gray-500">Couvertes</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-xl shrink-0"
          >
            🚨
          </div>
          <div>
            <p class="text-2xl font-black text-red-500">{{ stats.enAttente }}</p>
            <p class="text-sm text-gray-500">En attente</p>
          </div>
        </div>
      </div>

      <!-- FILTERS -->
      <div class="bg-white rounded-[24px] border border-gray-100 p-6 space-y-5">
        <!-- Search -->
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par groupe sanguin, service, note..."
            class="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
          />
        </div>

        <div class="grid md:grid-cols-3 gap-5">
          <!-- Status -->
          <div>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Statut</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in statusFilters"
                :key="s"
                @click="selectedStatus = s"
                :class="[
                  'px-3 py-1.5 rounded-xl text-xs font-bold transition',
                  selectedStatus === s
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
                ]"
              >
                {{ s }}
              </button>
            </div>
          </div>

          <!-- Blood -->
          <div>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Groupe sanguin
            </p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="g in bloodGroups"
                :key="g"
                @click="selectedBlood = g"
                :class="[
                  'px-3 py-1.5 rounded-xl text-xs font-bold transition',
                  selectedBlood === g
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
                ]"
              >
                {{ g }}
              </button>
            </div>
          </div>

          <!-- Level -->
          <div>
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Niveau d'urgence
            </p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="l in levelFilters"
                :key="l"
                @click="selectedLevel = l"
                :class="[
                  'px-3 py-1.5 rounded-xl text-xs font-bold transition',
                  selectedLevel === l
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
                ]"
              >
                {{ l }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- RESULTS COUNT -->
      <div class="flex items-center justify-between">
        <p class="text-sm text-gray-500">
          <span class="font-black text-gray-800">{{ filtered.length }}</span>
          demande{{ filtered.length > 1 ? 's' : '' }} trouvée{{ filtered.length > 1 ? 's' : '' }}
        </p>
      </div>

      <!-- TABLE — desktop -->
      <div
        class="hidden md:block bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden"
      >
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-100">
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Groupe
              </th>
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Service
              </th>
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Quantité
              </th>
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Urgence
              </th>
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Statut
              </th>
              <th
                class="text-left text-xs font-bold text-gray-400 uppercase tracking-wide px-6 py-4"
              >
                Date
              </th>
              <th class="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="r in filtered"
              :key="r.id"
              class="border-b border-gray-50 hover:bg-gray-50 transition cursor-pointer"
              @click="openRequest(r)"
            >
              <!-- Blood -->
              <td class="px-6 py-4">
                <span class="text-xl font-black text-red-600 bg-red-50 px-3 py-1 rounded-xl">{{
                  r.blood
                }}</span>
              </td>

              <!-- Service -->
              <td class="px-6 py-4">
                <p class="font-semibold text-gray-800 text-sm">{{ r.service }}</p>
                <p v-if="r.note" class="text-xs text-gray-400 mt-0.5 truncate max-w-[160px]">
                  {{ r.note }}
                </p>
              </td>

              <!-- Quantity progress -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <div class="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      class="h-full bg-blue-500 rounded-full"
                      :style="{ width: `${Math.min((r.received / r.quantity) * 100, 100)}%` }"
                    ></div>
                  </div>
                  <span class="text-xs font-bold text-gray-600"
                    >{{ r.received }}/{{ r.quantity }}</span
                  >
                </div>
              </td>

              <!-- Level -->
              <td class="px-6 py-4">
                <span
                  :class="['text-xs font-bold px-3 py-1.5 rounded-full', levelStyle(r.level)]"
                  >{{ r.level }}</span
                >
              </td>

              <!-- Status -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <span :class="['w-2 h-2 rounded-full', statusStyle(r.status).dot]"></span>
                  <span
                    :class="['text-xs font-bold px-2 py-1 rounded-lg', statusStyle(r.status).badge]"
                    >{{ r.status }}</span
                  >
                </div>
              </td>

              <!-- Date -->
              <td class="px-6 py-4">
                <span class="text-xs text-gray-400">{{ r.createdAt }}</span>
              </td>

              <!-- Arrow -->
              <td class="px-6 py-4 text-gray-300 text-lg">→</td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="7" class="px-6 py-16 text-center">
                <p class="text-4xl mb-3">🔍</p>
                <p class="font-black text-gray-700">Aucune demande trouvée</p>
                <p class="text-gray-400 text-sm mt-1">Essayez d'autres filtres.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- CARDS — mobile -->
      <div class="md:hidden space-y-4">
        <div
          v-for="r in filtered"
          :key="r.id"
          class="bg-white rounded-[20px] border border-gray-100 shadow-sm p-5"
          @click="openRequest(r)"
        >
          <div class="flex items-center justify-between mb-4">
            <span class="text-2xl font-black text-red-600 bg-red-50 px-3 py-1 rounded-xl">{{
              r.blood
            }}</span>
            <span :class="['text-xs font-bold px-3 py-1.5 rounded-full', levelStyle(r.level)]">{{
              r.level
            }}</span>
          </div>
          <p class="font-bold text-gray-800">{{ r.service }}</p>
          <p v-if="r.note" class="text-xs text-gray-400 mt-1">{{ r.note }}</p>
          <div class="flex items-center justify-between mt-4">
            <div class="flex items-center gap-2">
              <span :class="['w-2 h-2 rounded-full', statusStyle(r.status).dot]"></span>
              <span
                :class="['text-xs font-bold px-2 py-1 rounded-lg', statusStyle(r.status).badge]"
                >{{ r.status }}</span
              >
            </div>
            <span class="text-xs text-gray-400">{{ r.received }}/{{ r.quantity }} poches</span>
          </div>
        </div>
        <div v-if="filtered.length === 0" class="text-center py-16">
          <p class="text-4xl mb-3">🔍</p>
          <p class="font-black text-gray-700">Aucune demande trouvée</p>
        </div>
      </div>
    </div>

    <!-- MODAL DÉTAIL -->
    <Transition name="modal">
      <div
        v-if="showModal && selectedRequest"
        class="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
      >
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeModal"></div>

        <div class="relative bg-white rounded-[32px] w-full max-w-md shadow-2xl p-8 z-10">
          <button
            @click="closeModal"
            class="absolute top-5 right-5 w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center text-gray-500 font-bold"
          >
            ✕
          </button>

          <!-- Header modal -->
          <div class="flex items-center gap-4 mb-6">
            <div class="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center">
              <span class="text-2xl font-black text-red-600">{{ selectedRequest.blood }}</span>
            </div>
            <div>
              <h2 class="text-2xl font-black text-gray-900">{{ selectedRequest.service }}</h2>
              <div class="flex items-center gap-2 mt-1">
                <span
                  :class="['w-2 h-2 rounded-full', statusStyle(selectedRequest.status).dot]"
                ></span>
                <span
                  :class="[
                    'text-xs font-bold',
                    statusStyle(selectedRequest.status).badge,
                    'px-2 py-1 rounded-lg',
                  ]"
                >
                  {{ selectedRequest.status }}
                </span>
              </div>
            </div>
          </div>

          <!-- Note -->
          <div
            v-if="selectedRequest.note"
            class="bg-orange-50 border border-orange-100 rounded-2xl p-4 mb-5"
          >
            <p class="text-sm text-orange-700 font-medium">📝 {{ selectedRequest.note }}</p>
          </div>

          <!-- Details grid -->
          <div class="grid grid-cols-2 gap-3 mb-5">
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-xs text-gray-400 mb-1">Poches demandées</p>
              <p class="text-2xl font-black text-gray-800">{{ selectedRequest.quantity }}</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-xs text-gray-400 mb-1">Poches reçues</p>
              <p class="text-2xl font-black text-green-600">{{ selectedRequest.received }}</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-xs text-gray-400 mb-1">Répondants</p>
              <p class="text-2xl font-black text-blue-600">{{ selectedRequest.respondents }}</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-xs text-gray-400 mb-1">Urgence</p>
              <span
                :class="[
                  'text-xs font-black px-2 py-1 rounded-lg',
                  levelStyle(selectedRequest.level),
                ]"
              >
                {{ selectedRequest.level }}
              </span>
            </div>
          </div>

          <!-- Progress bar -->
          <div class="mb-6">
            <div class="flex justify-between text-sm text-gray-500 mb-2">
              <span>Progression</span>
              <span class="font-bold"
                >{{ selectedRequest.received }}/{{ selectedRequest.quantity }} poches</span
              >
            </div>
            <div class="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-blue-500 rounded-full transition-all"
                :style="{
                  width: `${Math.min((selectedRequest.received / selectedRequest.quantity) * 100, 100)}%`,
                }"
              ></div>
            </div>
          </div>

          <p class="text-xs text-gray-400 mb-6 text-center">
            Créée le {{ selectedRequest.createdAt }}
          </p>

          <!-- CTA -->
          <div class="flex gap-3">
            <button
              v-if="selectedRequest.status !== 'Expiré' && selectedRequest.status !== 'Couvert'"
              @click="cancelRequest(selectedRequest.id)"
              class="flex-1 py-3.5 rounded-2xl border-2 border-gray-200 hover:border-red-200 hover:bg-red-50 font-semibold text-gray-600 hover:text-red-600 transition text-sm"
            >
              Annuler
            </button>
            <button
              @click="(router.push({ name: 'hospitalDonors' }), closeModal())"
              class="flex-1 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow transition text-sm"
            >
              Voir les donneurs
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
