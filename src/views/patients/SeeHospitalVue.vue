<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
async function goToReply() {
  await router.push({ name: 'patientsReply' })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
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

        <button class="bg-gray-100 hover:bg-gray-200 transition px-5 py-3 rounded-xl font-semibold">
          Retour
        </button>
      </div>
    </header>

    <!-- CONTENT -->
    <section class="py-14">
      <div class="max-w-7xl mx-auto px-6">
        <!-- TOP -->
        <div class="bg-white rounded-[36px] shadow-sm border border-gray-100 overflow-hidden">
          <!-- COVER -->
          <div class="h-72 bg-linear-to-br from-red-700 via-red-600 to-red-500 relative">
            <div class="absolute inset-0 bg-black/10"></div>

            <div
              class="absolute bottom-8 left-8 right-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
            >
              <div>
                <div
                  class="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full backdrop-blur"
                >
                  <span class="w-2 h-2 rounded-full bg-green-400"></span>

                  <span class="text-sm text-white"> Centre disponible </span>
                </div>

                <h1 class="mt-5 text-5xl font-black text-white">Hôpital Général de Douala</h1>

                <p class="mt-3 text-red-100 text-lg">📍 Boulevard de la Liberté, Douala</p>
              </div>

              <button
                @click="goToReply"
                class="bg-white text-red-600 hover:bg-red-100 transition px-8 py-4 rounded-2xl font-bold shadow-lg"
              >
                Répondre à l’appel
              </button>
            </div>
          </div>

          <!-- BODY -->
          <div class="p-8 lg:p-10">
            <div class="grid lg:grid-cols-[1.2fr_0.8fr] gap-10">
              <!-- LEFT -->
              <div>
                <h2 class="text-3xl font-black text-gray-800">À propos de l’hôpital</h2>

                <p class="mt-6 text-gray-600 leading-relaxed">
                  L’Hôpital Général de Douala est l’un des principaux centres hospitaliers
                  spécialisés de la ville. Il dispose d’un service de transfusion sanguine et prend
                  en charge plusieurs urgences médicales nécessitant des dons rapides.
                </p>

                <!-- SERVICES -->
                <div class="mt-10">
                  <h3 class="text-2xl font-black text-gray-800">Services disponibles</h3>

                  <div class="grid md:grid-cols-2 gap-4 mt-6">
                    <div class="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                      ❤️ Transfusion sanguine
                    </div>

                    <div class="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                      🚑 Service d’urgence
                    </div>

                    <div class="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                      🧪 Analyses médicales
                    </div>

                    <div class="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                      🏥 Don de sang
                    </div>
                  </div>
                </div>

                <!-- ACTIVE ALERT -->
                <div class="mt-10 bg-red-50 border border-red-100 rounded-3xl p-8">
                  <div class="flex items-center justify-between">
                    <div>
                      <h3 class="text-2xl font-black text-red-700">Urgence active</h3>

                      <p class="mt-2 text-gray-600">Recherche de poches de sang O-</p>
                    </div>

                    <div class="w-20 h-20 rounded-3xl bg-white flex items-center justify-center">
                      <span class="text-3xl font-black text-red-600"> O- </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- RIGHT -->
              <div class="space-y-8">
                <!-- CONTACT -->
                <div class="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                  <h3 class="text-2xl font-black text-gray-800">Contact</h3>

                  <div class="mt-8 space-y-5">
                    <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                      <p class="text-sm text-gray-500">Téléphone</p>

                      <h4 class="font-bold mt-2">+237 6XX XX XX XX</h4>
                    </div>

                    <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                      <p class="text-sm text-gray-500">Email</p>

                      <h4 class="font-bold mt-2">contact@hospital.cm</h4>
                    </div>

                    <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                      <p class="text-sm text-gray-500">Horaires</p>

                      <h4 class="font-bold mt-2">24h / 24</h4>
                    </div>
                  </div>
                </div>

                <!-- MAP -->
                <div
                  class="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm"
                >
                  <div class="h-64 bg-gray-200 flex items-center justify-center">
                    <span class="text-gray-500 font-semibold"> 🗺️ Carte / Localisation </span>
                  </div>

                  <div class="p-6">
                    <button
                      class="w-full h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold shadow-lg"
                    >
                      Ouvrir l’itinéraire
                    </button>
                  </div>
                </div>

                <!-- STATS -->
                <div class="bg-red-600 text-white rounded-[32px] p-8 shadow-xl">
                  <h3 class="text-2xl font-black">Activité ShareBlood</h3>

                  <div class="grid grid-cols-2 gap-4 mt-8">
                    <div class="bg-white/10 rounded-2xl p-5">
                      <p class="text-red-100 text-sm">Donneurs aidés</p>

                      <h4 class="text-3xl font-black mt-2">248</h4>
                    </div>

                    <div class="bg-white/10 rounded-2xl p-5">
                      <p class="text-red-100 text-sm">Alertes publiées</p>

                      <h4 class="text-3xl font-black mt-2">39</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped></style>
