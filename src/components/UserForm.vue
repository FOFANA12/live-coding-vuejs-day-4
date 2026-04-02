<template>
  <form @submit.prevent="submit">
    <input
      type="email"
      class="form-control"
      id="exampleFormControlInput1"
      placeholder="name@example.com"
      v-model="inputEmail"
    />
    <input
      v-if="isAdmin"
      type="password"
      class="form-control"
      id="passwordCtrl"
      placeholder="Mot de passe"
      v-model="inputPasword"
    />

    <Button customClass="btn-success" label="Envoyer" buttonType="submit">
      <Send size="15" />
    </Button>
    <!-- <button type="submit" class="btn btn-success">Envoyer</button> -->
  </form>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useUserStore } from "@stores";
import Button from "./Button.vue";
import { Send } from "@lucide/vue";
const store = useUserStore();

const { inputEmail, inputPasword } = storeToRefs(store);

const { isAdmin, submit } = store;
</script>

<style scoped>
</style>