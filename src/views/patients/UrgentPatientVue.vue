<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const search = ref('')
const selectedFilter = ref('Tous')

async function goToReply() {
  await router.push({ name: 'patientsReply' })
}
async function goToSeeHospital() {
  await router.push({ name: 'patientsSeeHospital' })
}

const urgences = ref([
  {
    id: 1,
    hospital: 'Hôpital Général de Douala',
    blood: 'O-',
    quantity: '3 poches',
    distance: '2.4 km',
    level: 'URGENT',
    city: 'Douala',
    time: 'Publié il y a 5 min',
    description: 'Besoin immédiat pour une intervention chirurgicale urgente.',
  },
  {
    id: 2,
    hospital: 'Clinique Saint-Luc',
    blood: 'A+',
    quantity: '2 poches',
    distance: '4.1 km',
    level: 'PRIORITÉ',
    city: 'Akwa',
    time: 'Publié il y a 15 min',
    description: 'Recherche de donneurs disponibles dans les prochaines heures.',
  },
  {
    id: 3,
    hospital: 'Centre Médical Akwa',
    blood: 'B+',
    quantity: '1 poche',
    distance: '6.8 km',
    level: 'NORMAL',
    city: 'Bonamoussadi',
    time: 'Publié il y a 30 min',
    description: 'Besoin préventif pour renforcer le stock de sang.',
  },
  {
    id: 4,
    hospital: 'Hôpital Laquintinie',
    blood: 'AB+',
    quantity: '5 poches',
    distance: '3.2 km',
    level: 'URGENT',
    city: 'Douala',
    time: 'Publié il y a 2 min',
    description: 'Urgence critique nécessitant plusieurs donneurs rapidement.',
  },
])

const filteredUrgences = computed(() => {
  return urgences.value.filter((urgence) => {
    const matchSearch =
      urgence.hospital.toLowerCase().includes(search.value.toLowerCase()) ||
      urgence.blood.toLowerCase().includes(search.value.toLowerCase())

    const matchFilter = selectedFilter.value === 'Tous' || urgence.level === selectedFilter.value

    return matchSearch && matchFilter
  })
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        <!-- LOGO -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg">
            <span class="text-white text-xl font-black">
              <img src="../../assets/icons/img.png" alt="" />
            </span>
          </div>

          <div>
            <h1 class="text-xl font-black text-gray-900">ShareBlood</h1>

            <p class="text-xs text-gray-500">Save lives together</p>
          </div>
        </div>

        <!-- ACTIONS -->
        <div class="flex items-center gap-4">
          <button
            class="hidden md:flex bg-red-50 text-red-600 px-5 py-2 rounded-xl font-semibold hover:bg-red-100 transition"
          >
            Mon profil
          </button>

          <div
            class="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center font-bold text-red-600"
          >
            FM
          </div>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section class="bg-linear-to-br from-red-700 via-red-600 to-red-500 text-white">
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div class="max-w-3xl">
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur mb-6"
          >
            <span class="w-2 h-2 rounded-full bg-green-400"></span>

            <span class="text-sm"> Alertes en temps réel </span>
          </div>

          <h1 class="text-5xl font-black leading-tight">Les hôpitaux ont besoin de vous ❤️</h1>

          <p class="mt-6 text-red-100 text-lg leading-relaxed">
            Consultez les demandes urgentes proches de vous et participez à sauver des vies grâce au
            don de sang.
          </p>
        </div>

        <!-- SEARCH -->
        <div
          class="mt-10 bg-white rounded-[28px] p-4 shadow-2xl grid lg:grid-cols-[1fr_auto] gap-4"
        >
          <div class="flex items-center bg-gray-100 rounded-2xl px-5 h-16">
            <span class="mr-3 text-gray-500 text-xl">🔎</span>

            <input
              v-model="search"
              type="text"
              placeholder="Rechercher un hôpital ou un groupe sanguin..."
              class="bg-transparent outline-none w-full text-gray-700"
            />
          </div>

          <button
            class="bg-red-600 hover:bg-red-700 transition text-white px-8 rounded-2xl font-bold h-16 shadow-lg"
          >
            Rechercher
          </button>
        </div>
      </div>
    </section>

    <!-- FILTERS -->
    <section class="py-10">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-wrap gap-4">
          <button
            @click="selectedFilter = 'Tous'"
            :class="
              selectedFilter === 'Tous'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200'
            "
            class="px-6 py-3 rounded-2xl font-semibold transition"
          >
            Tous
          </button>

          <button
            @click="selectedFilter = 'URGENT'"
            :class="
              selectedFilter === 'URGENT'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200'
            "
            class="px-6 py-3 rounded-2xl font-semibold transition"
          >
            Urgents
          </button>

          <button
            @click="selectedFilter = 'PRIORITÉ'"
            :class="
              selectedFilter === 'PRIORITÉ'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200'
            "
            class="px-6 py-3 rounded-2xl font-semibold transition"
          >
            Priorité
          </button>

          <button
            @click="selectedFilter = 'NORMAL'"
            :class="
              selectedFilter === 'NORMAL'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200'
            "
            class="px-6 py-3 rounded-2xl font-semibold transition"
          >
            Normal
          </button>
        </div>
      </div>
    </section>

    <!-- URGENCES -->
    <section class="pb-20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-8">
          <div
            v-for="urgence in filteredUrgences"
            :key="urgence.id"
            class="bg-white rounded-4xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition"
          >
            <!-- TOP -->
            <div class="p-8">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3">
                    <span class="bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-full">
                      {{ urgence.level }}
                    </span>

                    <span class="text-sm text-gray-400">
                      {{ urgence.time }}
                    </span>
                  </div>

                  <h2 class="mt-5 text-3xl font-black text-gray-800">
                    {{ urgence.hospital }}
                  </h2>

                  <p class="mt-2 text-gray-500">📍 {{ urgence.city }}</p>
                </div>

                <div class="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center">
                  <span class="text-3xl font-black text-red-600">
                    {{ urgence.blood }}
                  </span>
                </div>
              </div>

              <!-- DESCRIPTION -->
              <div class="mt-8 bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <p class="text-gray-600 leading-relaxed">
                  {{ urgence.description }}
                </p>
              </div>

              <!-- DETAILS -->
              <div class="grid grid-cols-2 gap-4 mt-6">
                <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p class="text-sm text-gray-500">Quantité recherchée</p>

                  <h3 class="text-2xl font-black text-gray-800 mt-2">
                    {{ urgence.quantity }}
                  </h3>
                </div>

                <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p class="text-sm text-gray-500">Distance</p>

                  <h3 class="text-2xl font-black text-gray-800 mt-2">
                    {{ urgence.distance }}
                  </h3>
                </div>
              </div>

              <!-- ACTIONS -->
              <div class="grid md:grid-cols-2 gap-4 mt-8">
                <button
                  @click="goToReply"
                  class="h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold shadow-lg"
                >
                  Répondre à l’appel
                </button>

                <button
                  @click="goToSeeHospital"
                  class="h-14 border border-gray-200 hover:border-red-300 hover:bg-red-50 transition rounded-2xl font-semibold text-gray-700"
                >
                  Voir l’hôpital
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- EMPTY -->
        <div
          v-if="filteredUrgences.length === 0"
          class="bg-white rounded-[32px] border border-gray-100 p-14 text-center shadow-sm"
        >
          <div
            class="w-24 h-24 mx-auto rounded-full bg-red-50 flex items-center justify-center text-5xl"
          >
            🩸
          </div>

          <h2 class="mt-6 text-3xl font-black text-gray-800">Aucune urgence trouvée</h2>

          <p class="mt-3 text-gray-500">Essayez de modifier votre recherche ou vos filtres.</p>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-gray-200 py-8 bg-white">
      <div
        class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div>
          <h3 class="text-2xl font-black text-red-600">ShareBlood</h3>

          <p class="text-gray-500 text-sm mt-1">Sauver des vies grâce au don de sang.</p>
        </div>

        <div class="flex gap-6 text-sm text-gray-600">
          <a href="#" class="hover:text-red-600"> Accueil </a>

          <a href="#" class="hover:text-red-600"> Urgences </a>

          <a href="#" class="hover:text-red-600"> Profil </a>

          <a href="#" class="hover:text-red-600"> Contact </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped></style>
