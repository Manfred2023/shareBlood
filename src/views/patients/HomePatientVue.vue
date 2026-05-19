<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

async function goToUrgent() {
  await router.push({ name: 'patientsUrgent' })
}
async function goToReply() {
  await router.push({ name: 'patientsReply' })
}

const urgences = [
  {
    id: 1,
    hospital: 'Hôpital Général de Douala',
    blood: 'O-',
    quantity: '3 poches',
    distance: '2.4 km',
    level: 'URGENT',
    time: 'Il y a 5 min',
  },
  {
    id: 2,
    hospital: 'Clinique Saint-Luc',
    blood: 'A+',
    quantity: '2 poches',
    distance: '4.1 km',
    level: 'PRIORITÉ',
    time: 'Il y a 12 min',
  },
  {
    id: 3,
    hospital: 'Centre Médical Akwa',
    blood: 'B+',
    quantity: '1 poche',
    distance: '6.8 km',
    level: 'NORMAL',
    time: 'Il y a 30 min',
  },
]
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

        <!-- USER -->
        <div class="flex items-center gap-4">
          <button
            class="hidden md:flex bg-red-50 text-red-600 px-5 py-2 rounded-xl font-semibold hover:bg-red-100 transition"
          >
            ❤️ Mes dons
          </button>

          <div
            class="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 font-bold"
          >
            FM
          </div>
        </div>
      </div>
    </header>

    <!-- HERO -->
    <section class="bg-linear-to-br from-red-700 via-red-600 to-red-500 text-white">
      <div class="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <!-- LEFT -->
        <div>
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur mb-6"
          >
            <span class="w-2 h-2 rounded-full bg-green-400"></span>

            <span class="text-sm"> Alertes actives autour de vous </span>
          </div>

          <h1 class="text-4xl md:text-5xl font-black leading-tight">
            Votre don peut sauver une vie aujourd’hui ❤️
          </h1>

          <p class="mt-6 text-red-100 text-lg leading-relaxed">
            Consultez les demandes urgentes des hôpitaux proches de vous et participez rapidement
            aux dons de sang.
          </p>

          <div class="mt-8 flex flex-wrap gap-4">
            <button
              @click="goToUrgent"
              class="bg-white text-red-600 px-6 py-3 rounded-2xl font-bold hover:bg-red-100 transition shadow-lg"
            >
              Voir les urgences
            </button>

            <button
              class="border border-white/20 bg-white/10 backdrop-blur px-6 py-3 rounded-2xl font-bold hover:bg-white/20 transition"
            >
              Mon profil
            </button>
          </div>
        </div>

        <!-- RIGHT CARD -->
        <div class="relative">
          <div class="bg-white rounded-[32px] p-8 text-gray-800 shadow-2xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm">Votre groupe sanguin</p>

                <h2 class="text-5xl font-black text-red-600 mt-2">O+</h2>
              </div>

              <div
                class="w-20 h-20 rounded-3xl bg-red-100 flex items-center justify-center text-4xl"
              >
                🩸
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mt-8">
              <div class="bg-gray-100 rounded-2xl p-4">
                <p class="text-sm text-gray-500">Dons effectués</p>

                <h3 class="text-2xl font-black mt-1">4</h3>
              </div>

              <div class="bg-gray-100 rounded-2xl p-4">
                <p class="text-sm text-gray-500">Hôpitaux aidés</p>

                <h3 class="text-2xl font-black mt-1">3</h3>
              </div>
            </div>

            <button
              class="mt-8 w-full h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold shadow-lg"
            >
              Devenir disponible
            </button>
          </div>

          <!-- FLOATING -->
          <div
            class="hidden lg:flex absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl items-center gap-3"
          >
            <div class="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
              ✅
            </div>

            <div>
              <h4 class="font-bold text-gray-800">Disponible au don</h4>

              <p class="text-sm text-gray-500">Notifications activées</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ALERTS -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-6">
        <!-- TITLE -->
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 class="text-4xl font-black text-gray-800">Urgences proches</h2>

            <p class="text-gray-500 mt-3">Les dernières annonces des hôpitaux.</p>
          </div>

          <!-- FILTERS -->
          <div class="flex gap-3 flex-wrap">
            <button class="bg-red-600 text-white px-5 py-3 rounded-xl font-semibold">Tous</button>

            <button
              class="bg-white border border-gray-200 px-5 py-3 rounded-xl font-semibold hover:border-red-300 transition"
            >
              Urgents
            </button>

            <button
              class="bg-white border border-gray-200 px-5 py-3 rounded-xl font-semibold hover:border-red-300 transition"
            >
              Proches
            </button>
          </div>
        </div>

        <!-- CARDS -->
        <div class="grid lg:grid-cols-3 gap-8 mt-14">
          <div
            v-for="urgence in urgences"
            :key="urgence.id"
            class="bg-white rounded-[28px] border border-gray-100 shadow-sm hover:shadow-xl transition overflow-hidden"
          >
            <!-- TOP -->
            <div class="p-6">
              <div class="flex items-center justify-between">
                <span class="bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-full">
                  {{ urgence.level }}
                </span>

                <span class="text-sm text-gray-400">
                  {{ urgence.time }}
                </span>
              </div>

              <h3 class="mt-6 text-2xl font-black text-gray-800">
                {{ urgence.hospital }}
              </h3>

              <div class="mt-6 space-y-4">
                <div class="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <span class="text-gray-500"> Groupe recherché </span>

                  <span class="text-2xl font-black text-red-600">
                    {{ urgence.blood }}
                  </span>
                </div>

                <div class="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <span class="text-gray-500"> Quantité </span>

                  <span class="font-bold">
                    {{ urgence.quantity }}
                  </span>
                </div>

                <div class="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <span class="text-gray-500"> Distance </span>

                  <span class="font-bold">
                    {{ urgence.distance }}
                  </span>
                </div>
              </div>

              <button
                @click="goToReply"
                class="mt-8 w-full h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold shadow-lg"
              >
                Répondre à l’appel
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BLOOD INFO -->
    <section class="pb-20">
      <div class="max-w-7xl mx-auto px-6">
        <div class="bg-white rounded-[36px] border border-gray-100 shadow-sm p-10">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 class="text-4xl font-black text-gray-800">Compatibilité sanguine</h2>

              <p class="text-gray-500 mt-4 max-w-2xl">
                Vérifiez rapidement les compatibilités entre groupes sanguins afin de mieux
                comprendre les besoins des hôpitaux.
              </p>
            </div>

            <button
              class="bg-red-600 hover:bg-red-700 transition text-white px-8 py-4 rounded-2xl font-bold shadow-lg"
            >
              Voir les compatibilités
            </button>
          </div>

          <!-- GROUPS -->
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
