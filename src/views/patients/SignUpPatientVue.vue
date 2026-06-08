<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const loading = ref(false)
const showPassword = ref(false)
const accepted = ref(false)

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

const bloodGroups = ['A', 'B', 'AB', 'O']
const rhesusOptions = [
  { label: 'Positif (+)', value: '+' },
  { label: 'Négatif (-)', value: '-' },
]

async function goToPatients() {
  await router.push({ name: 'patients' })
}

async function submitForm() {
  if (!accepted.value) return
  loading.value = true
  await new Promise((r) => setTimeout(r, 1400))
  loading.value = false
  console.log(form.value)
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- LEFT PANEL -->
    <div
      class="hidden lg:flex w-[42%] bg-gradient-to-br from-red-800 via-red-600 to-red-400 relative overflow-hidden flex-col"
    >
      <div
        class="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
      <div
        class="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-300/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"
      />

      <div class="relative z-10 flex flex-col justify-between h-full p-12 text-white">
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <div
            class="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center shadow-lg overflow-hidden"
          >
            <img src="../../assets/icons/img.png" alt="" class="w-full h-full object-cover" />
          </div>
          <div>
            <h1 class="text-xl font-black tracking-tight">ShareBlood</h1>
            <p class="text-red-200 text-xs">Espace Donneur & Patient</p>
          </div>
        </div>

        <!-- Main copy -->
        <div>
          <div
            class="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 backdrop-blur mb-8"
          >
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span class="text-sm font-medium">Rejoignez la communauté</span>
          </div>

          <h2 class="text-4xl font-black leading-[1.15] tracking-tight">
            Ensemble,<br />
            <span class="text-red-200">sauvons</span><br />
            des vies ❤️
          </h2>

          <p class="mt-6 text-red-100 text-base leading-relaxed max-w-sm">
            En créant votre compte, vous rejoignez un réseau de donneurs solidaires prêts à répondre
            aux urgences hospitalières de Douala.
          </p>

          <!-- Steps -->
          <div class="mt-10 space-y-4">
            <div
              class="flex items-center gap-4 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"
            >
              <div
                class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg shrink-0"
              >
                1️⃣
              </div>
              <div>
                <p class="font-bold text-sm">Créez votre profil</p>
                <p class="text-red-200 text-xs mt-0.5">Renseignez vos infos médicales</p>
              </div>
            </div>
            <div
              class="flex items-center gap-4 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"
            >
              <div
                class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg shrink-0"
              >
                2️⃣
              </div>
              <div>
                <p class="font-bold text-sm">Recevez les alertes</p>
                <p class="text-red-200 text-xs mt-0.5">Urgences proches de vous</p>
              </div>
            </div>
            <div
              class="flex items-center gap-4 bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"
            >
              <div
                class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg shrink-0"
              >
                3️⃣
              </div>
              <div>
                <p class="font-bold text-sm">Donnez et sauvez</p>
                <p class="text-red-200 text-xs mt-0.5">Répondez aux appels d'urgence</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom -->
        <p class="text-red-200 text-xs">© 2026 ShareBlood · Sauver des vies ensemble.</p>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="flex-1 flex items-center justify-center p-6 lg:p-10 overflow-y-auto">
      <div class="w-full max-w-140 py-8">
        <!-- Mobile logo -->
        <div class="lg:hidden text-center mb-8">
          <div
            class="w-14 h-14 mx-auto rounded-2xl bg-red-600 flex items-center justify-center shadow-lg overflow-hidden"
          >
            <img src="../../assets/icons/img.png" alt="" class="w-full h-full object-cover" />
          </div>
          <h1 class="mt-3 text-2xl font-black text-gray-900">ShareBlood</h1>
          <p class="text-gray-500 text-sm">Création de compte</p>
        </div>

        <!-- Card -->
        <div
          class="bg-white rounded-[36px] shadow-2xl shadow-red-100 border border-gray-100 p-8 lg:p-10"
        >
          <!-- Header -->
          <div class="mb-8">
            <div
              class="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-2xl mb-5"
            >
              ❤️
            </div>
            <h2 class="text-3xl font-black text-gray-900 tracking-tight">
              Rejoignez la communauté
            </h2>
            <p class="mt-2 text-gray-500 text-sm leading-relaxed">
              Complétez vos informations pour recevoir les alertes de dons près de vous.
            </p>
          </div>

          <form class="space-y-5" @submit.prevent="submitForm">
            <!-- Nom + Prénom -->
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">👤</span>
                  <input
                    v-model="form.nom"
                    type="text"
                    placeholder="Votre nom"
                    class="w-full pl-11 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">👤</span>
                  <input
                    v-model="form.prenom"
                    type="text"
                    placeholder="Votre prénom"
                    class="w-full pl-11 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>
            </div>

            <!-- Email + Location -->
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Adresse email</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">✉️</span>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="email@example.com"
                    class="w-full pl-11 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Localisation</label>
                <div class="relative">
                  <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📍</span>
                  <input
                    v-model="form.location"
                    type="text"
                    placeholder="Ville / quartier"
                    class="w-full pl-11 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>
            </div>

            <!-- Groupe sanguin — boutons visuels -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-3">Groupe sanguin</label>
              <div class="grid grid-cols-4 gap-3">
                <button
                  v-for="g in bloodGroups"
                  :key="g"
                  type="button"
                  @click="form.groupe = g"
                  :class="[
                    'h-14 rounded-2xl border-2 font-black text-xl transition',
                    form.groupe === g
                      ? 'border-red-500 bg-red-600 text-white shadow-lg shadow-red-200'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-red-300 hover:bg-red-50',
                  ]"
                >
                  {{ g }}
                </button>
              </div>
            </div>

            <!-- Rhésus — boutons visuels -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-3">Rhésus</label>
              <div class="grid grid-cols-2 gap-3">
                <button
                  v-for="r in rhesusOptions"
                  :key="r.value"
                  type="button"
                  @click="form.rhesus = r.value"
                  :class="[
                    'h-14 rounded-2xl border-2 font-bold text-base transition',
                    form.rhesus === r.value
                      ? 'border-red-500 bg-red-600 text-white shadow-lg shadow-red-200'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-red-300 hover:bg-red-50',
                  ]"
                >
                  {{ r.label }}
                </button>
              </div>
            </div>

            <!-- Pathologie -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                Pathologie ou maladie
                <span class="text-gray-400 font-normal ml-1">(optionnel)</span>
              </label>
              <textarea
                v-model="form.maladie"
                rows="3"
                placeholder="Pathologie, allergie ou autre information médicale importante..."
                class="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition resize-none text-gray-800 placeholder-gray-400"
              ></textarea>
            </div>

            <!-- Password -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Créez un mot de passe sécurisé"
                  class="w-full pl-11 pr-14 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
                >
                  {{ showPassword ? '🙈' : '👁️' }}
                </button>
              </div>
            </div>

            <!-- Terms -->
            <label class="flex items-start gap-3 cursor-pointer select-none">
              <input
                v-model="accepted"
                type="checkbox"
                class="mt-1 w-4 h-4 rounded accent-red-600 cursor-pointer shrink-0"
              />
              <p class="text-sm text-gray-500 leading-relaxed">
                J'accepte les
                <a href="#" class="text-red-600 hover:underline font-medium"
                  >conditions d'utilisation</a
                >
                et le traitement de mes informations médicales dans le cadre du système ShareBlood.
              </p>
            </label>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="loading || !accepted"
              class="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed transition text-white py-4 rounded-2xl font-bold shadow-lg shadow-red-200 flex items-center justify-center gap-2 mt-2"
            >
              <span
                v-if="loading"
                class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
              ></span>
              <span>{{ loading ? 'Création en cours...' : 'Créer mon compte' }}</span>
            </button>
          </form>

          <!-- Login link -->
          <div class="mt-7 text-center">
            <p class="text-gray-500 text-sm">
              Déjà un compte ?
              <button
                @click="goToPatients"
                class="text-red-600 hover:text-red-700 font-semibold ml-1 transition"
              >
                Se connecter
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-spin {
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
</style>
