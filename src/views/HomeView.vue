<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

async function goToPatients() {
  await router.push({ name: 'patients' })
}
</script>
<template>
  <div class="bg-gray-50 text-gray-800">
    <header class="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <!-- LOGO -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg">
            <span class="text-white text-xl font-black">
              <img src="../assets/icons/img.png" alt="" />
            </span>
          </div>

          <div>
            <h1 class="text-xl font-black text-gray-900">ShareBlood</h1>

            <p class="text-xs text-gray-500">Save lives together</p>
          </div>
        </div>

        <nav class="hidden md:flex items-center gap-10">
          <a href="#" class="text-gray-700 hover:text-red-600 font-medium transition"> Accueil </a>

          <a href="#" class="text-gray-700 hover:text-red-600 font-medium transition"> Urgences </a>

          <a href="#" class="text-gray-700 hover:text-red-600 font-medium transition"> À propos </a>
        </nav>

        <!-- CTA -->
        <div class="flex items-center gap-4">
          <button
            @click="goToPatients"
            class="hidden sm:flex bg-red-600 hover:bg-red-700 transition cursor-pointer text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
          >
            Je suis donneur
          </button>

          <!-- MOBILE MENU -->
          <button
            class="md:hidden w-11 h-11 rounded-xl border border-gray-200 flex items-center justify-center"
          >
            ☰
          </button>
        </div>
      </div>
    </header>

    <section
      class="relative overflow-hidden bg-linear-to-br from-red-700 via-red-600 to-red-500 text-white"
    >
      <div
        class="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
      ></div>

      <div
        class="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 backdrop-blur"
          >
            <span class="w-2 h-2 rounded-full bg-green-400"></span>
            <span class="text-sm"> Plateforme de gestion et partage de sang </span>
          </div>

          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            Chaque don peut
            <span class="text-red-200">sauver une vie.</span>
          </h1>

          <p class="mt-6 text-lg text-red-100 leading-relaxed max-w-xl">
            ShareBlood connecte les hôpitaux et les donneurs volontaires afin de répondre rapidement
            aux besoins urgents en poches de sang.
          </p>

          <div class="mt-8 flex flex-wrap gap-4">
            <button
              @click="goToPatients"
              class="bg-white text-red-700 cursor-pointer hover:bg-red-100 transition px-6 py-3 rounded-xl font-semibold shadow-lg"
            >
              Je suis donneur
            </button>

            <button
              class="bg-red-900/40 border cursor-pointer border-white/20 hover:bg-red-900/60 transition px-6 py-3 rounded-xl font-semibold backdrop-blur"
            >
              Voir les urgences
            </button>
          </div>

          <div class="mt-12 grid grid-cols-3 gap-4">
            <div class="bg-white/10 rounded-2xl p-4 backdrop-blur">
              <h3 class="text-2xl font-bold">2.5K+</h3>
              <p class="text-sm text-red-100">Donneurs</p>
            </div>

            <div class="bg-white/10 rounded-2xl p-4 backdrop-blur">
              <h3 class="text-2xl font-bold">120+</h3>
              <p class="text-sm text-red-100">Hôpitaux</p>
            </div>

            <div class="bg-white/10 rounded-2xl p-4 backdrop-blur">
              <h3 class="text-2xl font-bold">850+</h3>
              <p class="text-sm text-red-100">Vies aidées</p>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="bg-white text-gray-800 rounded-3xl shadow-2xl p-6 lg:p-8">
            <div class="flex items-center justify-between mb-6">
              <div>
                <p class="text-sm text-gray-500">Urgence active</p>
                <h3 class="font-bold text-xl">Hôpital Général de Douala</h3>
              </div>

              <span class="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                URGENT
              </span>
            </div>

            <div class="space-y-4">
              <div class="flex items-center justify-between bg-gray-100 rounded-xl p-4">
                <div>
                  <p class="text-sm text-gray-500">Groupe recherché</p>
                  <h4 class="font-bold text-2xl text-red-600">O-</h4>
                </div>

                <div>
                  <p class="text-sm text-gray-500">Besoin</p>
                  <h4 class="font-bold text-xl">3 poches</h4>
                </div>
              </div>

              <div class="flex items-center justify-between bg-gray-100 rounded-xl p-4">
                <div>
                  <p class="text-sm text-gray-500">Distance</p>
                  <h4 class="font-semibold">2.4 km</h4>
                </div>

                <div>
                  <p class="text-sm text-gray-500">Temps restant</p>
                  <h4 class="font-semibold text-orange-500">45 min</h4>
                </div>
              </div>

              <button
                @click="goToPatients"
                class="w-full bg-red-600 cursor-pointer hover:bg-red-700 transition text-white py-4 rounded-xl font-semibold shadow-lg"
              >
                Répondre à l’appel
              </button>
            </div>
          </div>

          <div
            class="hidden lg:block absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-5 w-64"
          >
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                ❤️
              </div>

              <div>
                <h4 class="font-bold">Donneur disponible</h4>
                <p class="text-sm text-gray-500">Notification envoyée</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-24">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-4xl font-black">Comment ça fonctionne ?</h2>

          <p class="mt-4 text-gray-600">
            Un système rapide permettant de connecter les hôpitaux aux donneurs volontaires proches.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mt-16">
          <div
            class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition"
          >
            <div class="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl">
              🏥
            </div>

            <h3 class="mt-6 text-xl font-bold">L’hôpital publie une alerte</h3>

            <p class="mt-3 text-gray-600 leading-relaxed">
              Les établissements indiquent le groupe sanguin recherché et le niveau d’urgence.
            </p>
          </div>

          <div
            class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition"
          >
            <div class="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl">
              📲
            </div>

            <h3 class="mt-6 text-xl font-bold">Les donneurs sont notifiés</h3>

            <p class="mt-3 text-gray-600 leading-relaxed">
              Les particuliers proches reçoivent instantanément les demandes.
            </p>
          </div>

          <div
            class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition"
          >
            <div class="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl">
              ❤️
            </div>

            <h3 class="mt-6 text-xl font-bold">Le don est effectué</h3>

            <p class="mt-3 text-gray-600 leading-relaxed">
              Le donneur se rend dans le centre de santé pour sauver une vie.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- URGENT REQUESTS -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 class="text-4xl font-black">Demandes urgentes</h2>

            <p class="mt-3 text-gray-600">Les besoins actuels en temps réel.</p>
          </div>

          <button
            class="bg-red-600 hover:bg-red-700 transition text-white px-6 py-3 rounded-xl font-semibold"
          >
            Voir tout
          </button>
        </div>

        <div class="grid lg:grid-cols-3 gap-8 mt-14">
          <div class="border border-red-100 bg-red-50 rounded-3xl p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                URGENT
              </span>

              <span class="text-sm text-gray-500">2.4 km</span>
            </div>

            <h3 class="mt-6 text-2xl font-bold">Hôpital Général</h3>

            <div class="mt-6 space-y-3">
              <div class="flex justify-between">
                <span class="text-gray-500">Groupe</span>
                <span class="font-bold text-red-600">O-</span>
              </div>

              <div class="flex justify-between">
                <span class="text-gray-500">Besoin</span>
                <span class="font-semibold">3 poches</span>
              </div>
            </div>

            <button
              class="mt-8 w-full cursor-pointer bg-red-600 hover:bg-red-700 transition text-white py-3 rounded-xl font-semibold"
            >
              Répondre
            </button>
          </div>

          <div class="border border-gray-100 bg-white rounded-3xl p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                PRIORITÉ
              </span>

              <span class="text-sm text-gray-500">4.1 km</span>
            </div>

            <h3 class="mt-6 text-2xl font-bold">Clinique Saint-Luc</h3>

            <div class="mt-6 space-y-3">
              <div class="flex justify-between">
                <span class="text-gray-500">Groupe</span>
                <span class="font-bold text-red-600">A+</span>
              </div>

              <div class="flex justify-between">
                <span class="text-gray-500">Besoin</span>
                <span class="font-semibold">2 poches</span>
              </div>
            </div>

            <button
              class="mt-8 w-full cursor-pointer bg-gray-900 hover:bg-black transition text-white py-3 rounded-xl font-semibold"
            >
              Voir détails
            </button>
          </div>

          <div class="border border-gray-100 bg-white rounded-3xl p-6 shadow-sm">
            <div class="flex items-center justify-between">
              <span class="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                NORMAL
              </span>

              <span class="text-sm text-gray-500">6.8 km</span>
            </div>

            <h3 class="mt-6 text-2xl font-bold">Centre Médical Akwa</h3>

            <div class="mt-6 space-y-3">
              <div class="flex justify-between">
                <span class="text-gray-500">Groupe</span>
                <span class="font-bold text-red-600">B+</span>
              </div>

              <div class="flex justify-between">
                <span class="text-gray-500">Besoin</span>
                <span class="font-semibold">1 poche</span>
              </div>
            </div>

            <button
              class="mt-8 w-full cursor-pointer bg-gray-900 hover:bg-black transition text-white py-3 rounded-xl font-semibold"
            >
              Voir détails
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24">
      <div class="max-w-5xl mx-auto px-6">
        <div
          class="bg-linear-to-r from-red-700 to-red-500 rounded-[40px] p-10 lg:p-16 text-white text-center"
        >
          <h2 class="text-4xl font-black leading-tight">Rejoignez la communauté ShareBlood</h2>

          <p class="mt-6 text-red-100 max-w-2xl mx-auto text-lg">
            Recevez les alertes proches de vous et participez à sauver des vies grâce au don de
            sang.
          </p>

          <div class="mt-10 flex justify-center flex-wrap gap-4">
            <button
              class="bg-white text-red-700 hover:bg-red-100 transition px-8 py-4 rounded-xl font-bold shadow-lg"
            >
              Créer un compte
            </button>

            <button
              class="border border-white/30 hover:bg-white/10 transition px-8 py-4 rounded-xl font-bold"
            >
              En savoir plus
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-gray-200 py-8">
      <div
        class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div>
          <h3 class="text-2xl font-black text-red-600">ShareBlood</h3>

          <p class="text-gray-500 text-sm mt-1">Sauver des vies grâce au partage de sang.</p>
        </div>

        <div class="flex gap-6 text-gray-600 text-sm">
          <a href="#" class="hover:text-red-600">Accueil</a>
          <a href="#" class="hover:text-red-600">Urgences</a>
          <a href="#" class="hover:text-red-600">À propos</a>
          <a href="#" class="hover:text-red-600">Contact</a>
        </div>
      </div>
    </footer>
  </div>
</template>
