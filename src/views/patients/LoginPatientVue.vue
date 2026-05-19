<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const phone = ref('')
const password = ref('')
async function goToPatientsInscriptions() {
  await router.push({ name: 'patientsInscription' })
}
async function goToPatientsHomePage() {
  await router.push({ name: 'patientsHome' })
}
</script>

<template>
  <div
    class="min-h-screen bg-linear-to-br from-red-700 via-red-600 to-red-500 flex items-center justify-center px-6 py-10"
  >
    <div
      class="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
    ></div>

    <!-- CARD -->
    <div class="relative w-full max-w-md bg-white rounded-4xl shadow-2xl overflow-hidden">
      <!-- TOP -->
      <div class="bg-red-600 px-8 py-10 text-white text-center">
        <div
          class="w-20 h-20 mx-auto rounded-3xl bg-white backdrop-blur flex items-center justify-center shadow-lg"
        >
          <img class="w-14 h-14" src="../../assets/icons/img.png" alt="" />
        </div>

        <h1 class="mt-6 text-3xl font-black">ShareBlood</h1>

        <p class="mt-2 text-red-100">Connexion donneur / patient</p>
      </div>

      <!-- FORM -->
      <div class="p-8">
        <h2 class="text-2xl font-black text-gray-800">Bon retour 👋</h2>

        <p class="text-gray-500 mt-2">
          Connectez-vous pour accéder aux alertes et demandes de sang.
        </p>

        <form class="mt-8 space-y-6">
          <!-- PHONE -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Numéro de téléphone
            </label>

            <div
              class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
            >
              <span class="text-gray-500 mr-3">📞</span>

              <input
                v-model="phone"
                type="tel"
                placeholder="+237 6XX XX XX XX"
                class="bg-transparent outline-none w-full text-gray-700"
              />
            </div>
          </div>

          <!-- PASSWORD -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2"> Mot de passe </label>

            <div
              class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
            >
              <span class="text-gray-500 mr-3">🔒</span>

              <input
                v-model="password"
                type="password"
                placeholder="********"
                class="bg-transparent outline-none w-full text-gray-700"
              />
            </div>
          </div>

          <!-- FORGOT -->
          <div class="flex justify-end">
            <button type="button" class="text-sm text-red-600 hover:text-red-700 font-medium">
              Mot de passe oublié ?
            </button>
          </div>

          <!-- LOGIN BUTTON -->
          <button
          @click="goToPatientsHomePage"
            class="w-full h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold text-lg shadow-lg"
          >
            Se connecter
          </button>
        </form>

        <!-- DIVIDER -->
        <div class="relative my-8">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200"></div>
          </div>

          <div class="relative flex justify-center">
            <span class="bg-white px-4 text-sm text-gray-400"> ou </span>
          </div>
        </div>

        <!-- CREATE ACCOUNT -->
        <button
          @click="goToPatientsInscriptions"
          class="w-full h-14 border-2 border-red-100 hover:border-red-200 hover:bg-red-50 transition rounded-2xl text-red-600 font-bold"
        >
          Créer mon compte
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
