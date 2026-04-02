import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";

export const useArticleStore = defineStore("article", () => {
  const article = ref({
    id: null,
    name: null,
    price: null,
  });

  const articles = ref([]);

  const remove = (index) => {
    articles.value.splice(index, 1);
  };

  const find = async (articleId) => {
    await callApi();
    article.value = articles.value.find((a) => a.id === articleId);
    return article.value;
  };

  const update = (articleId) => {
    const index = articles.value.findIndex((a) => a.id === articleId);
    articles.value[index] = article.value;

    console.log("Article a été modifié");
  };

  const callApi = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos",
      );
      
      articles.value = response.data.map((todo) => {
        return {
          id: todo.id,
          name: todo.title,
          price: todo.id
        }
      })

      console.log(articles.value);
    } catch (error) {
      console.error(error);
    }
  };

  return { articles, remove, find, article, update, callApi };
});
