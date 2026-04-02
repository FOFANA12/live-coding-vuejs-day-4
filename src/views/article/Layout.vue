<template>
  <nav aria-label="breadcrumb">
    <ol class="breadcrumb">
      <li class="breadcrumb-item"><RouterLink :to="{name: 'home'}">Home</RouterLink></li>
      <li class="breadcrumb-item active" aria-current="page">Articles</li>
    </ol>
  </nav>
  <RouterView />
</template>

<script setup>
</script>

<style scoped>
</style>