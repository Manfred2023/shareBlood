<script setup>
const stocks = [
  { group: 'O+', quantity: 22 },
  { group: 'O-', quantity: 2 },
  { group: 'A+', quantity: 18 },
  { group: 'B+', quantity: 10 },
]
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-4xl font-black">Stock sanguin</h1>

        <p class="text-gray-500 mt-2">Gestion des réserves.</p>
      </div>

      <button class="bg-red-600 text-white px-6 py-4 rounded-2xl font-bold">
        Ajouter du stock
      </button>
    </div>

    <div class="bg-white rounded-[32px] p-8 border border-gray-100">
      <div v-for="stock in stocks" :key="stock.group" class="mb-6">
        <div class="flex justify-between mb-2">
          <span class="font-bold">
            {{ stock.group }}
          </span>

          <span>
            {{ stock.quantity }}
          </span>
        </div>

        <div class="h-4 bg-gray-100 rounded-full overflow-hidden">
          <div
            class="h-full bg-red-500 rounded-full"
            :style="{
              width: `${stock.quantity * 4}%`,
            }"
          />
        </div>
      </div>
    </div>
  </div>
</template>
