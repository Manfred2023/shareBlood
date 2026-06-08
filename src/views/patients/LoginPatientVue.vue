<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const phone = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

async function goToPatientsInscriptions() {
  await router.push({ name: 'patientsInscription' })
}

async function goToPatientsHomePage() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 1200))
  loading.value = false
  await router.push({ name: 'patientsHome' })
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- LEFT PANEL -->
    <div
      class="hidden lg:flex w-[52%] bg-gradient-to-br from-red-800 via-red-600 to-red-400 relative overflow-hidden flex-col"
    >
      <!-- Decorative blobs -->
      <div
        class="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />
      <div
        class="absolute bottom-0 right-0 w-[600px] h-[600px] bg-red-300/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"
      />
      <div
        class="absolute top-1/2 left-1/2 w-72 h-72 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      <!-- Content -->
      <div class="relative z-10 flex flex-col justify-between h-full p-14 text-white">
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
            <span class="text-sm font-medium">Alertes actives autour de vous</span>
          </div>

          <h2 class="text-5xl font-black leading-[1.1] tracking-tight">
            Votre don peut <br />
            <span class="text-red-200">sauver une vie</span><br />
            aujourd'hui ❤️
          </h2>

          <p class="mt-6 text-red-100 text-lg leading-relaxed max-w-md">
            Rejoignez le réseau ShareBlood, répondez aux urgences hospitalières et devenez un héros
            du quotidien.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 mt-12">
            <div class="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
              <h3 class="text-3xl font-black">127</h3>
              <p class="text-red-200 text-sm mt-1">Vies sauvées</p>
            </div>
            <div class="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
              <h3 class="text-3xl font-black">48</h3>
              <p class="text-red-200 text-sm mt-1">Hôpitaux actifs</p>
            </div>
            <div class="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/10">
              <h3 class="text-3xl font-black">24/7</h3>
              <p class="text-red-200 text-sm mt-1">Disponibilité</p>
            </div>
          </div>
        </div>

        <!-- Bottom badge -->
        <div
          class="bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-5 flex items-center gap-4"
        >
          <div
            class="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0"
          >
            🩸
          </div>
          <div>
            <h3 class="font-bold text-base">Donneurs & patients bienvenus</h3>
            <p class="text-red-200 text-sm">Ensemble, construisons un réseau de solidarité.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="flex-1 flex items-center justify-center p-6 lg:p-12">
      <div class="w-full max-w-[420px]">
        <!-- Mobile logo -->
        <div class="lg:hidden text-center mb-10">
          <div
            class="w-16 h-16 mx-auto rounded-3xl bg-red-600 flex items-center justify-center shadow-lg overflow-hidden"
          >
            <img src="../../assets/icons/img.png" alt="" class="w-full h-full object-cover" />
          </div>
          <h1 class="mt-4 text-3xl font-black text-gray-900">ShareBlood</h1>
          <p class="text-gray-500 text-sm">Espace Donneur & Patient</p>
        </div>

        <!-- Card -->
        <div class="bg-white rounded-[36px] shadow-2xl shadow-red-100 border border-gray-100 p-10">
          <!-- Header -->
          <div class="mb-8">
            <div
              class="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-2xl mb-5"
            >
              👋
            </div>
            <h2 class="text-3xl font-black text-gray-900 tracking-tight">Bon retour !</h2>
            <p class="mt-2 text-gray-500">Connectez-vous pour accéder aux alertes de sang.</p>
          </div>

          <!-- Form -->
          <form class="space-y-5" @submit.prevent="goToPatientsHomePage">
            <!-- Phone -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">
                Numéro de téléphone
              </label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"
                  >📞</span
                >
                <input
                  v-model="phone"
                  type="tel"
                  placeholder="+237 6XX XX XX XX"
                  class="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800 placeholder-gray-400"
                />
              </div>
            </div>

            <!-- Password -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2"> Mot de passe </label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"
                  >🔒</span
                >
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  class="w-full pl-12 pr-14 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-100 focus:border-red-500 transition text-gray-800"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition text-lg"
                >
                  {{ showPassword ? '🙈' : '👁️' }}
                </button>
              </div>
            </div>

            <!-- Forgot -->
            <div class="flex justify-end">
              <a href="#" class="text-sm text-red-600 hover:text-red-700 font-medium transition">
                Mot de passe oublié ?
              </a>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-red-600 hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed transition text-white py-4 rounded-2xl font-bold shadow-lg shadow-red-200 flex items-center justify-center gap-2"
            >
              <span
                v-if="loading"
                class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
              ></span>
              <span>{{ loading ? 'Connexion...' : 'Se connecter' }}</span>
            </button>
          </form>

          <!-- Divider -->
          <div class="relative my-7">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-100"></div>
            </div>
            <div class="relative flex justify-center">
              <span class="bg-white px-4 text-sm text-gray-400">ou</span>
            </div>
          </div>

          <!-- Register -->
          <button
            @click="goToPatientsInscriptions"
            class="w-full border-2 border-gray-100 hover:border-red-200 hover:bg-red-50 transition py-4 rounded-2xl font-semibold text-gray-700 hover:text-red-600"
          >
            Créer mon compte
          </button>
        </div>

        <!-- Footer -->
        <p class="text-center text-xs text-gray-400 mt-8">
          © 2026 ShareBlood · Sauver des vies grâce au don de sang.
        </p>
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
