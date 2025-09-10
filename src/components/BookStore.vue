<template>
    <div v-if="book">
      <h1>{{ book.title }}</h1>
      <img :src="book.img" :alt="book.title ">
      <p><strong>Автор:</strong> {{ book.author }}</p>
      <p><strong>Жанр:</strong> {{ book.genre }}</p>
      <p><strong>Описание:</strong> {{ book.description }}</p>
      <p><strong>Издатель:</strong> {{ book.publisher }}</p>
      <p><strong>Рейтинг:</strong> {{ book.rating }}</p>
      <router-link to="/">Назад к списку</router-link>
    </div>
  </template>
  
  <script>
  export default {
    props: ['book']
  };
  </script>
  