<template>
  <h1>Formulaire de creation</h1>

  <form>
    <div class="action-buttons">
      <RouterLink class="btn btn-sm btn-primary me-4" :to="{ name: 'article' }">
        Liste des articles
      </RouterLink>

      <Button customClass="btn-success" label="Envoyer" buttonType="submit">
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
        />
      </div>
      <div class="form-group mb-3">
        <label for="price" class="form-label">Prix de l'article</label>
        <input
          type="text"
          class="form-control"
          id="price"
          placeholder="Prix de l'article"
        />
      </div>
    </div>
  </form>
</template>

<script setup>
import Button from "@components/Button.vue";
import { Send } from "@lucide/vue";
</script>

<style scoped>
</style>