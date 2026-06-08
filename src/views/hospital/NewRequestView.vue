<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const urgencyLevels = [
  {
    id: 'urgent',
    label: 'URGENT',
    desc: 'Besoin immédiat — moins de 2h',
    icon: '🚨',
    color: 'border-red-500 bg-red-50 text-red-600',
    badge: 'bg-red-100 text-red-600',
  },
  {
    id: 'priority',
    label: 'PRIORITÉ',
    desc: 'Besoin sous 24h',
    icon: '⚠️',
    color: 'border-orange-400 bg-orange-50 text-orange-600',
    badge: 'bg-orange-100 text-orange-600',
  },
  {
    id: 'normal',
    label: 'NORMAL',
    desc: 'Besoin planifié — sous 72h',
    icon: '🕐',
    color: 'border-blue-400 bg-blue-50 text-blue-600',
    badge: 'bg-blue-100 text-blue-600',
  },
]

const selectedBlood = ref(null)
const quantity = ref(1)
const selectedUrgency = ref(null)
const submitted = ref(false)
const loading = ref(false)

const isValid = computed(() => selectedBlood.value && selectedUrgency.value && quantity.value >= 1)

function increment() {
  if (quantity.value < 10) quantity.value++
}
function decrement() {
  if (quantity.value > 1) quantity.value--
}

async function submitRequest() {
  if (!isValid.value) return
  loading.value = true
  await new Promise((r) => setTimeout(r, 1400))
  loading.value = false
  submitted.value = true
}

function goBack() {
  router.push({ name: 'hospital-dashboard' })
}

function newRequest() {
  selectedBlood.value = null
  quantity.value = 1
  selectedUrgency.value = null
  submitted.value = false
}
</script>

<template>
  <div class="min-h-screen bg-slate-50">
    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div class="max-w-4xl mx-auto h-20 px-6 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <button
            @click="goBack"
            class="w-10 h-10 rounded-2xl bg-gray-100 hover:bg-blue-100 hover:text-blue-600 transition flex items-center justify-center text-gray-600 font-bold text-lg"
          >
            ←
          </button>
          <div>
            <h1 class="text-xl font-black text-gray-900">Nouvelle demande</h1>
            <p class="text-xs text-gray-400">Hôpital Général de Douala</p>
          </div>
        </div>
        <div
          class="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm"
        >
          HG
        </div>
      </div>
    </header>

    <!-- SUCCESS STATE -->
    <div v-if="submitted" class="max-w-md mx-auto px-6 py-24 text-center">
      <div class="bg-white rounded-[36px] shadow-xl shadow-blue-100 border border-gray-100 p-12">
        <div
          class="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-5xl mx-auto mb-6"
        >
          ✅
        </div>
        <h2 class="text-3xl font-black text-gray-900">Demande envoyée !</h2>
        <p class="text-gray-500 mt-3 leading-relaxed">
          Votre alerte pour
          <span class="font-black text-blue-600">{{ selectedBlood }}</span>
          ({{ quantity }} poche{{ quantity > 1 ? 's' : '' }}) a été diffusée aux donneurs
          compatibles.
        </p>

        <div class="mt-8 bg-slate-50 rounded-2xl p-5 text-left space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-500 text-sm">Groupe sanguin</span>
            <span class="font-black text-red-600 text-lg">{{ selectedBlood }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500 text-sm">Quantité</span>
            <span class="font-bold">{{ quantity }} poche{{ quantity > 1 ? 's' : '' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500 text-sm">Niveau</span>
            <span
              :class="[
                'text-xs font-bold px-3 py-1 rounded-full',
                urgencyLevels.find((u) => u.id === selectedUrgency)?.badge,
              ]"
            >
              {{ urgencyLevels.find((u) => u.id === selectedUrgency)?.label }}
            </span>
          </div>
        </div>

        <div class="mt-8 flex gap-3">
          <button
            @click="newRequest"
            class="flex-1 py-4 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50 font-semibold text-gray-700 hover:text-blue-700 transition"
          >
            Nouvelle demande
          </button>
          <button
            @click="goBack"
            class="flex-1 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-200 transition"
          >
            Tableau de bord
          </button>
        </div>
      </div>
    </div>

    <!-- FORM STATE -->
    <div v-else class="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <!-- Progress indicator -->
      <div class="flex items-center gap-3">
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition',
            selectedBlood ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500',
          ]"
        >
          1
        </div>
        <div
          :class="[
            'flex-1 h-1 rounded-full transition',
            selectedBlood ? 'bg-blue-600' : 'bg-gray-200',
          ]"
        ></div>
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition',
            selectedUrgency ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500',
          ]"
        >
          2
        </div>
        <div
          :class="[
            'flex-1 h-1 rounded-full transition',
            selectedUrgency ? 'bg-blue-600' : 'bg-gray-200',
          ]"
        ></div>
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition',
            isValid ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500',
          ]"
        >
          3
        </div>
      </div>

      <!-- STEP 1 — Groupe sanguin -->
      <div class="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-lg">
            🩸
          </div>
          <div>
            <h2 class="text-xl font-black text-gray-900">Groupe sanguin recherché</h2>
            <p class="text-sm text-gray-400">Sélectionnez le groupe dont vous avez besoin</p>
          </div>
        </div>

        <div class="grid grid-cols-4 gap-3">
          <button
            v-for="group in bloodGroups"
            :key="group"
            @click="selectedBlood = group"
            :class="[
              'h-16 rounded-2xl border-2 font-black text-xl transition',
              selectedBlood === group
                ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300 hover:bg-blue-50',
            ]"
          >
            {{ group }}
          </button>
        </div>
      </div>

      <!-- STEP 2 — Quantité -->
      <div class="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-lg">
            🏥
          </div>
          <div>
            <h2 class="text-xl font-black text-gray-900">Quantité requise</h2>
            <p class="text-sm text-gray-400">Nombre de poches de sang nécessaires</p>
          </div>
        </div>

        <div class="flex items-center justify-center gap-8">
          <button
            @click="decrement"
            :disabled="quantity <= 1"
            class="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-blue-100 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition text-2xl font-black flex items-center justify-center"
          >
            −
          </button>

          <div class="text-center">
            <span class="text-6xl font-black text-blue-600">{{ quantity }}</span>
            <p class="text-gray-400 text-sm mt-1">poche{{ quantity > 1 ? 's' : '' }}</p>
          </div>

          <button
            @click="increment"
            :disabled="quantity >= 10"
            class="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-blue-100 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition text-2xl font-black flex items-center justify-center"
          >
            +
          </button>
        </div>

        <!-- Quick presets -->
        <div class="flex gap-3 justify-center mt-6">
          <button
            v-for="n in [1, 2, 3, 5]"
            :key="n"
            @click="quantity = n"
            :class="[
              'px-5 py-2 rounded-xl text-sm font-semibold transition',
              quantity === n
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600',
            ]"
          >
            {{ n }}
          </button>
        </div>
      </div>

      <!-- STEP 3 — Urgence -->
      <div class="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-lg">
            ⚡
          </div>
          <div>
            <h2 class="text-xl font-black text-gray-900">Niveau d'urgence</h2>
            <p class="text-sm text-gray-400">Définissez la priorité de cette demande</p>
          </div>
        </div>

        <div class="space-y-3">
          <button
            v-for="level in urgencyLevels"
            :key="level.id"
            @click="selectedUrgency = level.id"
            :class="[
              'w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition text-left',
              selectedUrgency === level.id
                ? level.color + ' border-2'
                : 'border-gray-200 bg-gray-50 hover:border-blue-200',
            ]"
          >
            <span class="text-2xl">{{ level.icon }}</span>
            <div class="flex-1">
              <div class="flex items-center gap-3">
                <span class="font-black text-gray-900">{{ level.label }}</span>
                <span :class="['text-xs font-bold px-2 py-1 rounded-full', level.badge]">
                  {{ level.label }}
                </span>
              </div>
              <p class="text-sm text-gray-500 mt-0.5">{{ level.desc }}</p>
            </div>
            <div
              :class="[
                'w-6 h-6 rounded-full border-2 flex items-center justify-center transition',
                selectedUrgency === level.id ? 'border-current bg-current' : 'border-gray-300',
              ]"
            >
              <div v-if="selectedUrgency === level.id" class="w-2 h-2 rounded-full bg-white"></div>
            </div>
          </button>
        </div>
      </div>

      <!-- RECAP + SUBMIT -->
      <div
        v-if="isValid"
        class="bg-gradient-to-br from-blue-700 to-blue-500 rounded-[28px] p-8 text-white"
      >
        <h3 class="font-black text-lg mb-4">Récapitulatif</h3>
        <div class="grid grid-cols-3 gap-4 mb-6">
          <div class="bg-white/10 rounded-2xl p-4 text-center">
            <p class="text-blue-200 text-xs mb-1">Groupe</p>
            <p class="text-3xl font-black">{{ selectedBlood }}</p>
          </div>
          <div class="bg-white/10 rounded-2xl p-4 text-center">
            <p class="text-blue-200 text-xs mb-1">Quantité</p>
            <p class="text-3xl font-black">{{ quantity }}</p>
          </div>
          <div class="bg-white/10 rounded-2xl p-4 text-center">
            <p class="text-blue-200 text-xs mb-1">Urgence</p>
            <p class="text-xl font-black">
              {{ urgencyLevels.find((u) => u.id === selectedUrgency)?.label }}
            </p>
          </div>
        </div>

        <button
          @click="submitRequest"
          :disabled="loading"
          class="w-full h-14 bg-white text-blue-700 hover:bg-blue-50 disabled:opacity-70 disabled:cursor-not-allowed transition rounded-2xl font-black text-lg shadow-lg flex items-center justify-center gap-3"
        >
          <span
            v-if="loading"
            class="w-5 h-5 border-2 border-blue-300 border-t-blue-700 rounded-full animate-spin"
          ></span>
          <span>{{ loading ? 'Envoi en cours...' : "🚀 Lancer l'alerte" }}</span>
        </button>
      </div>

      <!-- Disabled submit hint -->
      <div v-else class="text-center text-sm text-gray-400 pb-4">
        Complétez les 3 étapes pour envoyer votre demande.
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
</style>
