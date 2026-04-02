<template>
  <div v-if="article?.id">
    <h1>
      Aperçu d'un article
      <span class="text-danger">#{{ `${article.id}` }}</span>
    </h1>
    <form>
      <div class="action-buttons">
        <RouterLink
          class="btn btn-sm btn-primary me-4"
          :to="{ name: 'article' }"
        >
          Liste des articles
        </RouterLink>
      </div>

      <div class="form-container mt-5">
        <div class="form-group mb-3">
          <label for="name" class="form-label">Nom de l'article</label>
          <input
            type="text"
            class="form-control"
            id="name"
            placeholder="Nom de l'article"
            :value="article.name"
            disabled
          />
        </div>
        <div class="form-group mb-3">
          <label for="price" class="form-label">Prix de l'article</label>
          <input
            type="text"
            class="form-control"
            id="price"
            placeholder="Prix de l'article"
            :value="article.price"
            disabled
          />
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useArticleStore } from "@/stores";
import { computed } from "vue";

const store = useArticleStore();
const route = useRoute();
store.find(Number(route.params.id));
const article = computed(() => store.article);
</script>

<style scoped>
</style>