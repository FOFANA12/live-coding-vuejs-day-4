import { defineStore } from "pinia";
import { computed, reactive, ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const inputEmail = ref("");
  const inputPasword = ref("");
  const users = reactive([
    { id: 1, email: "user1@gmail.com"},
    { id: 2, email: "user2@gmail.com"},
    { id: 3, email: "user3@gmail.com"},
    { id: 4, email: "user4@gmail.com"},
    { id: 5, email: "user5@gmail.com"},
  ]);

  const isAdmin = computed(() => inputEmail.value === "fof@gmail.com");

  const submit = () => {
    console.log(`Input valeur est ${inputEmail.value}`);
  };

  const removeUser = (userId) => {
    const index = users.findIndex(u => u.id === userId);
    users.splice(index, 1);
  }

  return { inputEmail, inputPasword, submit, isAdmin, users, removeUser };
});
