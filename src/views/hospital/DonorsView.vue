<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const bloodGroups = ['Tous', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const availabilityFilters = ['Tous', 'Disponible', 'En route', 'Indisponible']

const selectedBlood = ref('Tous')
const selectedAvailability = ref('Tous')
const searchQuery = ref('')
const selectedDonor = ref(null)
const notifiedDonors = ref([])
const contactedDonors = ref([])
const showModal = ref(false)

const donors = ref([
  {
    id: 1,
    name: 'Jean-Paul Mbarga',
    initials: 'JM',
    blood: 'O-',
    dons: 7,
    distance: '1.2 km',
    status: 'Disponible',
    lastDon: 'Il y a 3 mois',
    phone: '+237 6 91 23 45 67',
  },
  {
    id: 2,
    name: 'Fatima Nkolo',
    initials: 'FN',
    blood: 'A+',
    dons: 4,
    distance: '2.8 km',
    status: 'Disponible',
    lastDon: 'Il y a 2 mois',
    phone: '+237 6 74 56 78 90',
  },
  {
    id: 3,
    name: 'Samuel Ekotto',
    initials: 'SE',
    blood: 'B+',
    dons: 12,
    distance: '3.5 km',
    status: 'En route',
    lastDon: 'Il y a 4 mois',
    phone: '+237 6 55 34 12 89',
  },
  {
    id: 4,
    name: 'Aïcha Bello',
    initials: 'AB',
    blood: 'AB+',
    dons: 2,
    distance: '4.1 km',
    status: 'Disponible',
    lastDon: 'Il y a 6 mois',
    phone: '+237 6 82 67 45 23',
  },
  {
    id: 5,
    name: 'Patrick Mvondo',
    initials: 'PM',
    blood: 'O+',
    dons: 9,
    distance: '5.0 km',
    status: 'Indisponible',
    lastDon: 'Il y a 1 mois',
    phone: '+237 6 61 90 34 56',
  },
  {
    id: 6,
    name: 'Clarisse Tagne',
    initials: 'CT',
    blood: 'A-',
    dons: 3,
    distance: '5.6 km',
    status: 'Disponible',
    lastDon: 'Il y a 5 mois',
    phone: '+237 6 43 21 87 65',
  },
  {
    id: 7,
    name: 'Hervé Ondoa',
    initials: 'HO',
    blood: 'B-',
    dons: 6,
    distance: '6.2 km',
    status: 'En route',
    lastDon: 'Il y a 3 mois',
    phone: '+237 6 78 54 32 10',
  },
  {
    id: 8,
    name: 'Marie-Claire Fouda',
    initials: 'MF',
    blood: 'O-',
    dons: 15,
    distance: '7.1 km',
    status: 'Disponible',
    lastDon: 'Il y a 4 mois',
    phone: '+237 6 95 12 67 43',
  },
  {
    id: 9,
    name: 'Alain Nguema',
    initials: 'AN',
    blood: 'AB-',
    dons: 1,
    distance: '8.3 km',
    status: 'Indisponible',
    lastDon: 'Il y a 8 mois',
    phone: '+237 6 30 89 56 74',
  },
])

const statusColor = (status) => {
  if (status === 'Disponible') return 'bg-green-100 text-green-600'
  if (status === 'En route') return 'bg-orange-100 text-orange-600'
  return 'bg-gray-100 text-gray-400'
}

const statusDot = (status) => {
  if (status === 'Disponible') return 'bg-green-500'
  if (status === 'En route') return 'bg-orange-400'
  return 'bg-gray-300'
}

const avatarColor = (id) => {
  const colors = [
    'bg-blue-100 text-blue-600',
    'bg-purple-100 text-purple-600',
    'bg-teal-100 text-teal-600',
    'bg-pink-100 text-pink-600',
    'bg-indigo-100 text-indigo-600',
  ]
  return colors[id % colors.length]
}

const filteredDonors = computed(() => {
  return donors.value.filter((d) => {
    const matchBlood = selectedBlood.value === 'Tous' || d.blood === selectedBlood.value
    const matchAvail =
      selectedAvailability.value === 'Tous' || d.status === selectedAvailability.value
    const matchSearch =
      d.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      d.blood.includes(searchQuery.value)
    return matchBlood && matchAvail && matchSearch
  })
})

const stats = computed(() => ({
  total: donors.value.length,
  available: donors.value.filter((d) => d.status === 'Disponible').length,
  onWay: donors.value.filter((d) => d.status === 'En route').length,
}))

function openDonor(donor) {
  selectedDonor.value = donor
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedDonor.value = null
}

function notify(donor) {
  if (!notifiedDonors.value.includes(donor.id)) {
    notifiedDonors.value.push(donor.id)
  }
}

function contact(donor) {
  if (!contactedDonors.value.includes(donor.id)) {
    contactedDonors.value.push(donor.id)
  }
}

function notifyAll() {
  filteredDonors.value
    .filter((d) => d.status === 'Disponible')
    .forEach((d) => {
      if (!notifiedDonors.value.includes(d.id)) notifiedDonors.value.push(d.id)
    })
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
            <h1 class="text-xl font-black text-gray-900">Donneurs</h1>
            <p class="text-xs text-gray-400">Hôpital Général de Douala</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button
            @click="notifyAll"
            class="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow"
          >
            📡 Notifier tous les disponibles
          </button>
          <div
            class="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm"
          >
            HG
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-6 py-10 space-y-8">
      <!-- STATS STRIP -->
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-xl">
            👥
          </div>
          <div>
            <p class="text-2xl font-black text-gray-900">{{ stats.total }}</p>
            <p class="text-sm text-gray-500">Donneurs inscrits</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl">
            ✅
          </div>
          <div>
            <p class="text-2xl font-black text-green-600">{{ stats.available }}</p>
            <p class="text-sm text-gray-500">Disponibles</p>
          </div>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-xl">
            🚗
          </div>
          <div>
            <p class="text-2xl font-black text-orange-500">{{ stats.onWay }}</p>
            <p class="text-sm text-gray-500">En route</p>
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
            placeholder="Rechercher un donneur ou un groupe sanguin..."
            class="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
          />
        </div>

        <!-- Blood filter -->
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
                'px-4 py-2 rounded-xl text-sm font-bold transition',
                selectedBlood === g
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
              ]"
            >
              {{ g }}
            </button>
          </div>
        </div>

        <!-- Availability filter -->
        <div>
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
            Disponibilité
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="a in availabilityFilters"
              :key="a"
              @click="selectedAvailability = a"
              :class="[
                'px-4 py-2 rounded-xl text-sm font-semibold transition',
                selectedAvailability === a
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
              ]"
            >
              {{ a }}
            </button>
          </div>
        </div>
      </div>

      <!-- RESULTS COUNT -->
      <div class="flex items-center justify-between">
        <p class="text-gray-500 text-sm">
          <span class="font-black text-gray-800">{{ filteredDonors.length }}</span> donneur{{
            filteredDonors.length > 1 ? 's' : ''
          }}
          trouvé{{ filteredDonors.length > 1 ? 's' : '' }}
        </p>
        <button
          @click="notifyAll"
          class="md:hidden flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold"
        >
          📡 Notifier tous
        </button>
      </div>

      <!-- DONORS GRID -->
      <div v-if="filteredDonors.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="donor in filteredDonors"
          :key="donor.id"
          class="bg-white rounded-[24px] border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden"
        >
          <div class="p-6">
            <!-- Top row -->
            <div class="flex items-start justify-between mb-5">
              <div class="flex items-center gap-3">
                <div
                  :class="[
                    'w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg',
                    avatarColor(donor.id),
                  ]"
                >
                  {{ donor.initials }}
                </div>
                <div>
                  <h3 class="font-black text-gray-900 text-base leading-tight">{{ donor.name }}</h3>
                  <div class="flex items-center gap-1.5 mt-1">
                    <span :class="['w-2 h-2 rounded-full', statusDot(donor.status)]"></span>
                    <span
                      :class="[
                        'text-xs font-semibold',
                        donor.status === 'Disponible'
                          ? 'text-green-600'
                          : donor.status === 'En route'
                            ? 'text-orange-500'
                            : 'text-gray-400',
                      ]"
                    >
                      {{ donor.status }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="text-2xl font-black text-red-600 bg-red-50 rounded-xl px-3 py-1">
                {{ donor.blood }}
              </div>
            </div>

            <!-- Info row -->
            <div class="grid grid-cols-3 gap-2 mb-5">
              <div class="bg-gray-50 rounded-xl p-3 text-center">
                <p class="text-lg font-black text-gray-800">{{ donor.dons }}</p>
                <p class="text-xs text-gray-400">dons</p>
              </div>
              <div class="bg-gray-50 rounded-xl p-3 text-center">
                <p class="text-sm font-black text-gray-800">{{ donor.distance }}</p>
                <p class="text-xs text-gray-400">distance</p>
              </div>
              <div class="bg-gray-50 rounded-xl p-3 text-center">
                <p class="text-xs font-bold text-gray-600 leading-tight">{{ donor.lastDon }}</p>
                <p class="text-xs text-gray-400">dernier don</p>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-2">
              <button
                @click="openDonor(donor)"
                class="flex-1 h-11 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-600 hover:text-blue-600 font-semibold text-sm transition"
              >
                Profil
              </button>
              <button
                @click="contact(donor)"
                :class="[
                  'flex-1 h-11 rounded-xl font-semibold text-sm transition',
                  contactedDonors.includes(donor.id)
                    ? 'bg-gray-100 text-gray-400 cursor-default'
                    : 'border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100',
                ]"
              >
                {{ contactedDonors.includes(donor.id) ? '✓ Contacté' : '📞 Contacter' }}
              </button>
              <button
                @click="notify(donor)"
                :disabled="donor.status === 'Indisponible'"
                :class="[
                  'flex-1 h-11 rounded-xl font-semibold text-sm transition shadow',
                  notifiedDonors.includes(donor.id)
                    ? 'bg-green-500 text-white cursor-default'
                    : donor.status === 'Indisponible'
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white',
                ]"
              >
                {{ notifiedDonors.includes(donor.id) ? '✓ Notifié' : '📡 Notifier' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- EMPTY STATE -->
      <div v-else class="text-center py-20">
        <div class="text-6xl mb-4">🔍</div>
        <h3 class="text-xl font-black text-gray-700">Aucun donneur trouvé</h3>
        <p class="text-gray-400 mt-2">Essayez d'autres filtres ou une autre recherche.</p>
      </div>
    </div>

    <!-- MODAL — PROFIL DONNEUR -->
    <Transition name="modal">
      <div
        v-if="showModal && selectedDonor"
        class="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
        @click.self="closeModal"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="closeModal"></div>

        <!-- Panel -->
        <div class="relative bg-white rounded-[32px] w-full max-w-md shadow-2xl p-8 z-10">
          <!-- Close -->
          <button
            @click="closeModal"
            class="absolute top-5 right-5 w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center text-gray-500 font-bold"
          >
            ✕
          </button>

          <!-- Avatar + name -->
          <div class="flex items-center gap-4 mb-6">
            <div
              :class="[
                'w-20 h-20 rounded-3xl flex items-center justify-center font-black text-2xl',
                avatarColor(selectedDonor.id),
              ]"
            >
              {{ selectedDonor.initials }}
            </div>
            <div>
              <h2 class="text-2xl font-black text-gray-900">{{ selectedDonor.name }}</h2>
              <div class="flex items-center gap-2 mt-1">
                <span :class="['w-2.5 h-2.5 rounded-full', statusDot(selectedDonor.status)]"></span>
                <span
                  :class="[
                    'text-sm font-semibold',
                    selectedDonor.status === 'Disponible'
                      ? 'text-green-600'
                      : selectedDonor.status === 'En route'
                        ? 'text-orange-500'
                        : 'text-gray-400',
                  ]"
                >
                  {{ selectedDonor.status }}
                </span>
              </div>
            </div>
          </div>

          <!-- Blood type big -->
          <div class="bg-red-50 rounded-2xl p-5 flex items-center justify-between mb-5">
            <div>
              <p class="text-sm text-gray-500">Groupe sanguin</p>
              <p class="text-5xl font-black text-red-600 mt-1">{{ selectedDonor.blood }}</p>
            </div>
            <span class="text-4xl">🩸</span>
          </div>

          <!-- Details grid -->
          <div class="grid grid-cols-3 gap-3 mb-6">
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-2xl font-black text-gray-800">{{ selectedDonor.dons }}</p>
              <p class="text-xs text-gray-400 mt-1">Dons effectués</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-lg font-black text-gray-800">{{ selectedDonor.distance }}</p>
              <p class="text-xs text-gray-400 mt-1">Distance</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-4 text-center">
              <p class="text-xs font-bold text-gray-700 leading-tight">
                {{ selectedDonor.lastDon }}
              </p>
              <p class="text-xs text-gray-400 mt-1">Dernier don</p>
            </div>
          </div>

          <!-- Phone -->
          <div class="bg-blue-50 rounded-2xl p-4 flex items-center justify-between mb-6">
            <div>
              <p class="text-xs text-gray-400">Téléphone</p>
              <p class="font-bold text-gray-800 mt-0.5">{{ selectedDonor.phone }}</p>
            </div>
            <span class="text-2xl">📱</span>
          </div>

          <!-- CTA -->
          <div class="flex gap-3">
            <button
              @click="(contact(selectedDonor), closeModal())"
              :class="[
                'flex-1 h-13 py-3.5 rounded-2xl font-bold transition',
                contactedDonors.includes(selectedDonor.id)
                  ? 'bg-gray-100 text-gray-400'
                  : 'border-2 border-blue-200 text-blue-600 hover:bg-blue-50',
              ]"
            >
              {{ contactedDonors.includes(selectedDonor.id) ? '✓ Contacté' : '📞 Contacter' }}
            </button>
            <button
              @click="(notify(selectedDonor), closeModal())"
              :disabled="selectedDonor.status === 'Indisponible'"
              :class="[
                'flex-1 h-13 py-3.5 rounded-2xl font-bold transition shadow',
                notifiedDonors.includes(selectedDonor.id)
                  ? 'bg-green-500 text-white'
                  : selectedDonor.status === 'Indisponible'
                    ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white',
              ]"
            >
              {{ notifiedDonors.includes(selectedDonor.id) ? '✓ Notifié' : '📡 Notifier' }}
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
