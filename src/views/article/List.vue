<template>
  <h1>Liste des articles</h1>

  <RouterLink class="btn btn-sm btn-primary" :to="{ name: 'article_create' }">
    <Plus size="15" />
    Nouvel article
  </RouterLink>

  <table class="table">
    <thead>
      <tr>
        <th scope="col">Id</th>
        <th scope="col">Name</th>
        <th scope="col">Price</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(article, index) in store.articles" :key="article.id">
        <th scope="row">{{ article.id }}</th>
        <td>{{ article.name }}</td>
        <td>{{ article.price }}</td>
        <td>
          <Button customClass="btn-danger me-3" @on-click="store.remove(index)">
            <Trash2 size="15" />
          </Button>

          <RouterLink
            class="btn btn-sm btn-warning me-3"
            :to="{ name: 'article_edit', params: { id: article.id } }"
          >
            <Edit size="15" />
          </RouterLink>

          <RouterLink
            class="btn btn-sm btn-info me-3"
            :to="{ name: 'article_show', params: { id: article.id } }"
          >
            <Eye size="15" />
          </RouterLink>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { ref, reactive } from "vue";
import Button from "@components/Button.vue";
import { Edit, Eye, Plus, Trash2 } from "@lucide/vue";
import { useArticleStore } from "@/stores";

const store = useArticleStore();

store.callApi();
</script>

<style scoped>
</style>