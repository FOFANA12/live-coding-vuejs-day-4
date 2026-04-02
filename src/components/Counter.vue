<template>
  <h2>Valeur actuelle est : {{ store.count }}</h2>
  <button type="button" class="btn btn-info me-4" @click="store.increment">
    +
  </button>
  <button type="button" class="btn btn-danger" @click="store.decrement">
    -
  </button>
</template>
<script setup>
import { useCounterStore } from "@stores";
import { onUpdated, onMounted, onUnmounted } from "vue";
const store = useCounterStore();

console.log("Composant Counter est créé");

onMounted(() => {
  console.log("Composant Counter est monté");
});

onUpdated(() => {
  console.log("DOM Virtuel a été mise a jour");
});

onUnmounted(() => {
  console.log("Composant est demonté du DOM Virtuel");
})
</script>

<style scoped>
</style>