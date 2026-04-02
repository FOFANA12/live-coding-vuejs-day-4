<template>
  <Counter v-if="show" />
  <Button customClass="btn-success d-block mt-4" @click="show = !show">
    <Eye size="15" v-if="!show" />
    <EyeOff size="15" v-else />
  </Button>
</template>

<script setup>
import { ref } from "vue";
import Counter from "../components/Counter.vue";
import Button from "../components/Button.vue";
import { Eye, EyeOff } from "@lucide/vue";

const show = ref(true);
</script>

<style scoped>
</style>