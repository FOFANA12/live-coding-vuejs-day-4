<template>
  <table class="table">
    <thead>
      <tr>
        <th scope="col">Id</th>
        <th scope="col">Email</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in users" :key="user.id">
        <th scope="row">{{ user.id }}</th>
        <td>{{ user.email }}</td>
        <td>
          <Button customClass="btn-danger me-3">
            <Trash2 size="15" />
          </Button>
          <Button customClass="btn-warning">
            <Edit size="15" />
          </Button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script setup>
import Button from "./Button.vue";
import { Trash2, Edit } from "@lucide/vue";
const emit = defineEmits(["on-remove"]);
defineProps({
  users: Array,
});

const removeLine = (userId) => {
  emit("on-remove", userId);
};
</script>
<style>
</style>