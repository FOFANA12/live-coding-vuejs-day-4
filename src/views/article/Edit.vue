<template>
  <div v-if="article?.id">
    <h1>
      Formulaire de modification
      <span class="text-danger">#{{ `${article.id}` }}</span>
    </h1>
    <form @submit.prevent="submit">
      <div class="action-buttons">
        <RouterLink
          class="btn btn-sm btn-primary me-4"
          :to="{ name: 'article' }"
        >
          Liste des articles
        </RouterLink>

        <Button
          customClass="btn-success"
          label="Enregistrer"
          buttonType="submit"
        >
          <Send size="15" />
        </Button>
      </div>

      <div class="form-container mt-5">
        <div class="form-group mb-3">
          <label for="name" class="form-label">Nom de l'article</label>
          <input
            type="text"
            class="form-control"
            id="name"
            placeholder="Nom de l'article"
            v-model="store.article.name"
          />
        </div>
        <div class="form-group mb-3">
          <label for="price" class="form-label">Prix de l'article</label>
          <input
            type="text"
            class="form-control"
            id="price"
            placeholder="Prix de l'article"
            v-model="store.article.price"
          />
        </div>
      </div>
    </form>
  </div>
  <div v-else>En attente de chargement</div>
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import { useArticleStore } from "@/stores";
import Button from "@components/Button.vue";
import { Send } from "@lucide/vue";
import { computed, onBeforeMount, onMounted } from "vue";

const store = useArticleStore();
const route = useRoute();
const router = useRouter();

store.find(Number(route.params.id));
const article = computed(() => store.article);

const submit = () => {
  store.update(route.params.id);
  // redirection
  router.push({
    name: "article_show",
    params: { id: route.params.id },
  });
};

</script>

<style scoped>
</style>