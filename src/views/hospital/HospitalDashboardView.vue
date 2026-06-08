<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

async function goToNewRequest() {
  await router.push({ name: 'hospital-request' })
}
async function goToRequests() {
  await router.push({ name: 'hospital-all-request' })
}
async function goToDonors() {
  await router.push({ name: 'hospital-donor' })
}

const activeRequests = ref([
  {
    id: 1,
    blood: 'O-',
    quantity: 3,
    needed: 3,
    level: 'URGENT',
    respondents: 2,
    createdAt: 'Il y a 5 min',
    status: 'En attente',
  },
  {
    id: 2,
    blood: 'A+',
    quantity: 2,
    needed: 2,
    level: 'PRIORITÉ',
    respondents: 1,
    createdAt: 'Il y a 12 min',
    status: 'En cours',
  },
  {
    id: 3,
    blood: 'B+',
    quantity: 1,
    needed: 1,
    level: 'NORMAL',
    respondents: 3,
    createdAt: 'Il y a 30 min',
    status: 'Couvert',
  },
])

const stats = [
  { label: 'Demandes actives', value: '3', icon: '🩸', bg: 'bg-red-50', text: 'text-red-600' },
  { label: 'Donneurs contactés', value: '18', icon: '👥', bg: 'bg-blue-50', text: 'text-blue-600' },
  {
    label: 'Dons reçus ce mois',
    value: '42',
    icon: '✅',
    bg: 'bg-green-50',
    text: 'text-green-600',
  },
  { label: 'Vies sauvées', value: '127', icon: '❤️', bg: 'bg-orange-50', text: 'text-orange-600' },
]

const levelColor = (level) => {
  if (level === 'URGENT') return 'bg-red-100 text-red-600'
  if (level === 'PRIORITÉ') return 'bg-orange-100 text-orange-600'
  return 'bg-green-100 text-green-600'
}

const statusColor = (status) => {
  if (status === 'En attente') return 'text-red-500'
  if (status === 'En cours') return 'text-orange-500'
  return 'text-green-500'
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        <!-- LOGO -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg">
            <img src="../../assets/icons/img.png" alt="" />
          </div>
          <div>
            <h1 class="text-xl font-black text-gray-900">ShareBlood</h1>
            <p class="text-xs text-gray-500">Portail Hôpital</p>
          </div>
        </div>

        <!-- HOSPITAL USER -->
        <div class="flex items-center gap-4">
          <div class="hidden md:flex flex-col items-end">
            <span class="text-sm font-bold text-gray-800">Hôpital Général de Douala</span>
            <span class="text-xs text-gray-400">Administrateur</span>
          </div>
          <div
            class="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold"
          >
            HG
          </div>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section class="bg-gradient-to-br from-blue-800 via-blue-700 to-blue-500 text-white">
      <div class="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <!-- LEFT -->
        <div>
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur mb-6"
          >
            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span class="text-sm">Portail actif — Douala, Cameroun</span>
          </div>

          <h1 class="text-4xl md:text-5xl font-black leading-tight">
            Gérez vos besoins en sang en temps réel 🏥
          </h1>

          <p class="mt-6 text-blue-100 text-lg leading-relaxed">
            Publiez vos demandes urgentes, suivez les donneurs disponibles et recevez les dons
            rapidement grâce au réseau ShareBlood.
          </p>

          <div class="mt-8 flex flex-wrap gap-4">
            <button
              @click="goToNewRequest"
              class="bg-white text-blue-700 px-6 py-3 rounded-2xl font-bold hover:bg-blue-50 transition shadow-lg"
            >
              ➕ Nouvelle demande
            </button>
            <button
              @click="goToDonors"
              class="border border-white/20 bg-white/10 backdrop-blur px-6 py-3 rounded-2xl font-bold hover:bg-white/20 transition"
            >
              👥 Voir les donneurs
            </button>
          </div>
        </div>

        <!-- RIGHT CARD -->
        <div class="relative">
          <div class="bg-white rounded-[32px] p-8 text-gray-800 shadow-2xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">Demandes actives</p>
                <h2 class="text-5xl font-black text-blue-600 mt-2">3</h2>
              </div>
              <div
                class="w-20 h-20 rounded-3xl bg-blue-100 flex items-center justify-center text-4xl"
              >
                🏥
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mt-8">
              <div class="bg-gray-100 rounded-2xl p-4">
                <p class="text-sm text-gray-500">Donneurs en route</p>
                <h3 class="text-2xl font-black mt-1">6</h3>
              </div>
              <div class="bg-gray-100 rounded-2xl p-4">
                <p class="text-sm text-gray-500">Poches reçues</p>
                <h3 class="text-2xl font-black mt-1">42</h3>
              </div>
            </div>

            <button
              @click="goToNewRequest"
              class="mt-8 w-full h-14 bg-blue-600 hover:bg-blue-700 transition rounded-2xl text-white font-bold shadow-lg"
            >
              Lancer une alerte d'urgence
            </button>
          </div>

          <!-- FLOATING -->
          <div
            class="hidden lg:flex absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl items-center gap-3"
          >
            <div class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
              📡
            </div>
            <div>
              <h4 class="font-bold text-gray-800">Réseau actif</h4>
              <p class="text-sm text-gray-500">18 donneurs connectés</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="stat in stats"
            :key="stat.label"
            :class="[stat.bg, 'rounded-[24px] p-6 border border-gray-100']"
          >
            <div class="text-3xl mb-2">{{ stat.icon }}</div>
            <h3 :class="['text-3xl font-black', stat.text]">{{ stat.value }}</h3>
            <p class="text-gray-500 text-sm mt-1">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ACTIVE REQUESTS -->
    <section class="pb-20">
      <div class="max-w-7xl mx-auto px-6">
        <!-- TITLE -->
        <div class="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <h2 class="text-4xl font-black text-gray-800">Mes demandes actives</h2>
            <p class="text-gray-500 mt-3">Suivez en temps réel l'état de vos appels aux dons.</p>
          </div>

          <div class="flex gap-3 flex-wrap">
            <button
              @click="goToRequests"
              class="bg-white border border-gray-200 px-5 py-3 rounded-xl font-semibold hover:border-blue-300 transition"
            >
              Toutes les demandes
            </button>
            <button
              @click="goToNewRequest"
              class="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              ➕ Nouvelle demande
            </button>
          </div>
        </div>

        <!-- CARDS -->
        <div class="grid lg:grid-cols-3 gap-8">
          <div
            v-for="req in activeRequests"
            :key="req.id"
            class="bg-white rounded-[28px] border border-gray-100 shadow-sm hover:shadow-xl transition overflow-hidden"
          >
            <div class="p-6">
              <div class="flex items-center justify-between">
                <span :class="['text-xs font-bold px-3 py-2 rounded-full', levelColor(req.level)]">
                  {{ req.level }}
                </span>
                <span class="text-sm text-gray-400">{{ req.createdAt }}</span>
              </div>

              <!-- BLOOD TYPE BIG -->
              <div class="mt-6 flex items-center gap-4">
                <div class="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
                  <span class="text-2xl font-black text-red-600">{{ req.blood }}</span>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">Groupe recherché</p>
                  <h3 class="text-xl font-black text-gray-800">
                    {{ req.quantity }} poche{{ req.quantity > 1 ? 's' : '' }} requise{{
                      req.quantity > 1 ? 's' : ''
                    }}
                  </h3>
                </div>
              </div>

              <!-- PROGRESS BAR -->
              <div class="mt-6">
                <div class="flex justify-between text-sm text-gray-500 mb-2">
                  <span>Progression</span>
                  <span>{{ req.respondents }} / {{ req.needed }} donneurs</span>
                </div>
                <div class="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-blue-500 rounded-full transition-all"
                    :style="{ width: `${Math.min((req.respondents / req.needed) * 100, 100)}%` }"
                  ></div>
                </div>
              </div>

              <div class="flex items-center justify-between mt-6 bg-gray-50 rounded-2xl p-4">
                <span class="text-gray-500">Statut</span>
                <span :class="['font-bold', statusColor(req.status)]">● {{ req.status }}</span>
              </div>

              <div class="mt-4 flex gap-3">
                <button
                  @click="goToRequests"
                  class="flex-1 h-12 border border-blue-200 text-blue-600 rounded-2xl font-semibold hover:bg-blue-50 transition"
                >
                  Détails
                </button>
                <button
                  class="flex-1 h-12 bg-blue-600 hover:bg-blue-700 transition rounded-2xl text-white font-bold shadow"
                >
                  Notifier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BLOOD COMPATIBILITY -->
    <section class="pb-20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="bg-white rounded-[36px] border border-gray-100 shadow-sm p-10">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 class="text-4xl font-black text-gray-800">Compatibilité sanguine</h2>
              <p class="text-gray-500 mt-4 max-w-2xl">
                Consultez les compatibilités pour optimiser vos demandes et cibler les bons
                donneurs.
              </p>
            </div>
            <button
              class="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-2xl font-bold shadow-lg"
            >
              Voir les compatibilités
            </button>
          </div>

          <div class="grid md:grid-cols-4 gap-6 mt-12">
            <div class="bg-red-50 rounded-3xl p-6 text-center border border-red-100">
              <h3 class="text-4xl font-black text-red-600">O-</h3>
              <p class="text-gray-500 mt-3 text-sm">Donneur universel</p>
            </div>
            <div class="bg-gray-50 rounded-3xl p-6 text-center border border-gray-100">
              <h3 class="text-4xl font-black text-red-600">A+</h3>
              <p class="text-gray-500 mt-3 text-sm">Très demandé</p>
            </div>
            <div class="bg-gray-50 rounded-3xl p-6 text-center border border-gray-100">
              <h3 class="text-4xl font-black text-red-600">B+</h3>
              <p class="text-gray-500 mt-3 text-sm">Compatible spécifique</p>
            </div>
            <div class="bg-gray-50 rounded-3xl p-6 text-center border border-gray-100">
              <h3 class="text-4xl font-black text-red-600">AB+</h3>
              <p class="text-gray-500 mt-3 text-sm">Receveur universel</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-gray-200 py-8 bg-white">
      <div
        class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div>
          <h3 class="text-2xl font-black text-blue-600">ShareBlood</h3>
          <p class="text-gray-500 text-sm mt-1">Portail Hôpital — Sauver des vies ensemble.</p>
        </div>
        <div class="flex gap-6 text-sm text-gray-600">
          <a href="#" class="hover:text-blue-600">Tableau de bord</a>
          <a href="#" class="hover:text-blue-600">Demandes</a>
          <a href="#" class="hover:text-blue-600">Donneurs</a>
          <a href="#" class="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped></style>
