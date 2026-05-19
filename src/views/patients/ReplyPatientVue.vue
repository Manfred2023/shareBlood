<script setup>
import { ref } from 'vue'

const isAvailable = ref(false)
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-5xl mx-auto h-20 px-6 flex items-center justify-between">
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
      <div class="max-w-5xl mx-auto px-6">
        <div class="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
          <!-- LEFT -->
          <div class="space-y-8">
            <!-- ALERT CARD -->
            <div class="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3">
                    <span class="bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-full">
                      URGENT
                    </span>

                    <span class="text-gray-400 text-sm"> Il y a 5 min </span>
                  </div>

                  <h1 class="mt-5 text-4xl font-black text-gray-800">Hôpital Général de Douala</h1>

                  <p class="mt-3 text-gray-500">📍 Boulevard de la Liberté, Douala</p>
                </div>

                <div class="w-24 h-24 rounded-3xl bg-red-50 flex items-center justify-center">
                  <span class="text-4xl font-black text-red-600"> O- </span>
                </div>
              </div>

              <!-- DESCRIPTION -->
              <div class="mt-8 bg-red-50 border border-red-100 rounded-3xl p-6">
                <h3 class="font-bold text-red-700 text-lg">Besoin urgent de sang</h3>

                <p class="mt-3 text-gray-600 leading-relaxed">
                  L’hôpital recherche actuellement plusieurs donneurs pour une urgence médicale
                  nécessitant des poches de sang O-.
                </p>
              </div>

              <!-- DETAILS -->
              <div class="grid md:grid-cols-3 gap-4 mt-8">
                <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p class="text-sm text-gray-500">Quantité</p>

                  <h3 class="text-2xl font-black mt-2">3 poches</h3>
                </div>

                <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p class="text-sm text-gray-500">Distance</p>

                  <h3 class="text-2xl font-black mt-2">2.4 km</h3>
                </div>

                <div class="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <p class="text-sm text-gray-500">Temps estimé</p>

                  <h3 class="text-2xl font-black mt-2">12 min</h3>
                </div>
              </div>
            </div>

            <!-- CONFIRM -->
            <div class="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
              <h2 class="text-3xl font-black text-gray-800">Confirmer votre disponibilité</h2>

              <p class="mt-3 text-gray-500 leading-relaxed">
                En répondant à cet appel, l’hôpital sera immédiatement informé de votre
                disponibilité pour effectuer un don.
              </p>

              <!-- CHECKBOX -->
              <div
                class="mt-8 bg-gray-50 border border-gray-100 rounded-2xl p-5 flex items-start gap-4"
              >
                <input v-model="isAvailable" type="checkbox" class="mt-1 w-5 h-5 accent-red-600" />

                <p class="text-gray-600 leading-relaxed">
                  Je confirme être disponible et en capacité de me rendre à l’hôpital pour effectuer
                  un don de sang.
                </p>
              </div>

              <!-- ACTIONS -->
              <div class="grid md:grid-cols-2 gap-4 mt-8">
                <button
                  :disabled="!isAvailable"
                  class="h-14 rounded-2xl text-white font-bold shadow-lg transition"
                  :class="
                    isAvailable ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-300 cursor-not-allowed'
                  "
                >
                  Confirmer ma présence
                </button>

                <button
                  class="h-14 rounded-2xl border border-gray-200 hover:border-red-300 hover:bg-red-50 transition font-semibold text-gray-700"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>

          <!-- RIGHT -->
          <div class="space-y-8">
            <!-- USER -->
            <div class="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
              <div class="flex items-center gap-4">
                <div
                  class="w-20 h-20 rounded-3xl bg-red-100 flex items-center justify-center text-3xl"
                >
                  ❤️
                </div>

                <div>
                  <h3 class="text-2xl font-black text-gray-800">Donneur compatible</h3>

                  <p class="text-gray-500 mt-1">Votre groupe correspond à cette urgence.</p>
                </div>
              </div>

              <div class="mt-8 space-y-4">
                <div class="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <span class="text-gray-500"> Votre groupe </span>

                  <span class="font-black text-red-600 text-xl"> O+ </span>
                </div>

                <div class="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                  <span class="text-gray-500"> Dernier don </span>

                  <span class="font-semibold"> Il y a 4 mois </span>
                </div>
              </div>
            </div>

            <!-- IMPORTANT -->
            <div class="bg-red-600 text-white rounded-[32px] p-8 shadow-xl">
              <h3 class="text-2xl font-black">Avant votre déplacement</h3>

              <ul class="mt-6 space-y-4 text-red-100">
                <li>• Mangez avant de vous rendre à l’hôpital</li>

                <li>• Hydratez-vous correctement</li>

                <li>• Munissez-vous d’une pièce d’identité</li>

                <li>• Signalez toute pathologie récente</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped></style>
