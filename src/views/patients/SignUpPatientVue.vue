<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
async function goToPatients() {
  await router.push({ name: 'patients' })
}

const form = ref({
  nom: '',
  prenom: '',
  email: '',
  location: '',
  groupe: '',
  rhesus: '',
  maladie: '',
  password: '',
})
</script>

<template>
  <div
    class="min-h-screen bg-linear-to-br from-red-700 via-red-600 to-red-500 py-10 px-6 flex items-center justify-center"
  >
    <!-- BACKGROUND -->
    <div
      class="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"
    ></div>

    <!-- CARD -->
    <div class="relative w-full max-w-3xl bg-white rounded-[36px] shadow-2xl overflow-hidden">
      <div class="bg-red-600 px-8 py-10 text-white">
        <div class="flex items-center gap-4">
          <div
            class="w-20 h-20 rounded-3xl bg-white flex items-center justify-center backdrop-blur shadow-lg"
          >
            <img class="w-14 h-14" src="../../assets/icons/img.png" alt="" />
          </div>

          <div>
            <h1 class="text-4xl font-black">ShareBlood</h1>

            <p class="text-red-100 mt-1">Création de compte patient / donneur</p>
          </div>
        </div>
      </div>

      <!-- FORM -->
      <div class="p-8 lg:p-10">
        <div class="mb-8">
          <h2 class="text-3xl font-black text-gray-800">Rejoignez la communauté ❤️</h2>

          <p class="text-gray-500 mt-2">
            Complétez vos informations afin de recevoir les alertes de dons de sang proches de vous.
          </p>
        </div>

        <form class="space-y-6">
          <!-- NAMES -->
          <div class="grid md:grid-cols-2 gap-6">
            <!-- NOM -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Nom </label>

              <div
                class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
              >
                <span class="mr-3 text-gray-500">👤</span>

                <input
                  v-model="form.nom"
                  type="text"
                  placeholder="Votre nom"
                  class="bg-transparent outline-none w-full"
                />
              </div>
            </div>

            <!-- PRENOM -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Prénom </label>

              <div
                class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
              >
                <span class="mr-3 text-gray-500">👤</span>

                <input
                  v-model="form.prenom"
                  type="text"
                  placeholder="Votre prénom"
                  class="bg-transparent outline-none w-full"
                />
              </div>
            </div>
          </div>

          <!-- EMAIL + LOCATION -->
          <div class="grid md:grid-cols-2 gap-6">
            <!-- EMAIL -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Adresse email </label>

              <div
                class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
              >
                <span class="mr-3 text-gray-500">✉️</span>

                <input
                  v-model="form.email"
                  type="email"
                  placeholder="email@example.com"
                  class="bg-transparent outline-none w-full"
                />
              </div>
            </div>

            <!-- LOCATION -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Localisation </label>

              <div
                class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
              >
                <span class="mr-3 text-gray-500">📍</span>

                <input
                  v-model="form.location"
                  type="text"
                  placeholder="Votre ville / quartier"
                  class="bg-transparent outline-none w-full"
                />
              </div>
            </div>
          </div>

          <!-- BLOOD GROUP -->
          <div class="grid md:grid-cols-2 gap-6">
            <!-- GROUP -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Groupe sanguin </label>

              <select
                v-model="form.groupe"
                class="w-full h-14 bg-gray-100 border border-gray-200 rounded-2xl px-4 outline-none focus:border-red-500 focus:bg-white transition"
              >
                <option value="">Sélectionner</option>
                <option>A</option>
                <option>B</option>
                <option>AB</option>
                <option>O</option>
              </select>
            </div>

            <!-- RHESUS -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Rhésus </label>

              <select
                v-model="form.rhesus"
                class="w-full h-14 bg-gray-100 border border-gray-200 rounded-2xl px-4 outline-none focus:border-red-500 focus:bg-white transition"
              >
                <option value="">Sélectionner</option>
                <option>Positif (+)</option>
                <option>Négatif (-)</option>
              </select>
            </div>
          </div>

          <!-- MALADIE -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">
              Pathologie ou maladie
            </label>

            <textarea
              v-model="form.maladie"
              rows="5"
              placeholder="Indiquez une pathologie, allergie ou autre information médicale importante..."
              class="w-full bg-gray-100 border border-gray-200 rounded-2xl p-4 outline-none focus:border-red-500 focus:bg-white transition resize-none"
            ></textarea>
          </div>

          <!-- PASSWORD -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2"> Mot de passe </label>

            <div
              class="flex items-center bg-gray-100 border border-gray-200 rounded-2xl px-4 h-14 focus-within:border-red-500 focus-within:bg-white transition"
            >
              <span class="mr-3 text-gray-500">🔒</span>

              <input
                v-model="form.password"
                type="password"
                placeholder="Créer un mot de passe"
                class="bg-transparent outline-none w-full"
              />
            </div>
          </div>

          <!-- TERMS -->
          <div class="flex items-start gap-3">
            <input type="checkbox" class="mt-1 w-5 h-5 accent-red-600" />

            <p class="text-sm text-gray-500 leading-relaxed">
              J’accepte les conditions d’utilisation et le traitement de mes informations médicales
              dans le cadre du système ShareBlood.
            </p>
          </div>

          <!-- BUTTON -->
          <button
            type="submit"
            class="w-full h-14 bg-red-600 hover:bg-red-700 transition rounded-2xl text-white font-bold text-lg shadow-lg"
          >
            Créer mon compte
          </button>
        </form>

        <!-- LOGIN -->
        <div class="mt-8 text-center">
          <p class="text-gray-500">
            Vous avez déjà un compte ?

            <button
              @click="goToPatients"
              class="text-red-600 hover:text-red-700 font-semibold ml-1"
            >
              Se connecter
            </button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
