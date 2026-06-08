<script setup>
import { RouterView, RouterLink } from 'vue-router'

const menus = [
  {
    name: 'Dashboard',
    icon: '📊',
    route: '/hospital/dashboard',
  },
  {
    name: 'Demandes',
    icon: '🚨',
    route: '/hospital/requests',
  },
  {
    name: 'Stock sanguin',
    icon: '🩸',
    route: '/hospital/stock',
  },
  {
    name: 'Donneurs',
    icon: '👥',
    route: '/hospital/donors',
  },
  {
    name: 'Rapports',
    icon: '📈',
    route: '/hospital/reports',
  },
  {
    name: 'Paramètres',
    icon: '⚙️',
    route: '/hospital/settings',
  },
]
</script>

<template>
  <div class="bg-gray-50 min-h-screen">
    <div class="flex">
      <aside class="hidden lg:flex flex-col w-72 bg-white border-r border-gray-100 min-h-screen">
        <div class="p-6 border-b border-gray-100">
          <div class="flex items-center gap-3">
            <div
              class="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center text-2xl"
            >
              🩸
            </div>

            <div>
              <h2 class="font-black text-xl">ShareBlood</h2>

              <p class="text-gray-500 text-sm">Hospital Portal</p>
            </div>
          </div>
        </div>

        <div class="flex-1 p-4">
          <RouterLink
            v-for="menu in menus"
            :key="menu.route"
            :to="menu.route"
            class="flex items-center gap-4 p-4 rounded-2xl mb-2 transition"
            active-class="bg-red-50 border border-red-100 text-red-600"
          >
            <span class="text-xl">
              {{ menu.icon }}
            </span>

            <span class="font-semibold">
              {{ menu.name }}
            </span>
          </RouterLink>
        </div>

        <div class="p-4 border-t border-gray-100">
          <button
            class="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-semibold cursor-pointer"
          >
            Déconnexion
          </button>
        </div>
      </aside>

      <main class="flex-1">
        <header class="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
          <div class="h-20 px-8 flex items-center justify-between">
            <div class="flex items-center gap-4">
              <input
                type="text"
                placeholder="Rechercher..."
                class="w-80 px-5 py-3 rounded-2xl border border-gray-200 outline-none focus:border-red-500"
              />
            </div>

            <div class="flex items-center gap-5">
              <button class="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center">
                🔔
              </button>

              <div class="flex items-center gap-3">
                <div
                  class="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold"
                >
                  HG
                </div>

                <div>
                  <p class="font-bold">Hôpital Général</p>

                  <p class="text-sm text-gray-500">Administrateur</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div class="p-8">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>
