import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import List from './components/List.vue';
import Book from './components/BookStore.vue';
const books = [
    { 
      id: '1', 
      title: 'Преступление и наказание', 
      author: 'Фёдор Достоевский', 
      genre: 'Драма', 
      rating: 4.5, 
      description: 'Роман о нравственных терзаниях студента, совершившего преступление.', 
      publisher: 'Азбука', 
      img: 'https://cdn1.ozone.ru/s3/multimedia-t/6008637185.jpg' 
    },
    { 
      id: '2', 
      title: '1984', 
      author: 'Джордж Оруэлл', 
      genre: 'Фантастика', 
      rating: 4.7, 
      description: 'Антиутопический роман о тоталитарном будущем.', 
      publisher: 'Penguin Books', 
      img: 'https://avatars.mds.yandex.net/get-mpic/4525599/img_id4674313862181824673.jpeg/orig' 
    },
    { 
      id: '3', 
      title: 'Гордость и предубеждение', 
      author: 'Джейн Остин', 
      genre: 'Роман', 
      rating: 4.6, 
      description: 'История любви и нравов в Англии XIX века.', 
      publisher: 'Vintage', 
      img: 'https://cdn1.ozone.ru/s3/multimedia-9/6425866149.jpg' 
    },
    { 
      id: '4', 
      title: 'Голодные игры', 
      author: 'Сьюзен Коллинз', 
      genre: 'Боевик', 
      rating: 4.8, 
      description: 'Действие разворачивается в постапокалиптическом мире, где дети борются за выживание в жестокой игре.', 
      publisher: 'Росмэн', 
      img: 'https://avatars.mds.yandex.net/get-mpic/7981123/img_id2743596268859661959.jpeg/orig' 
    },
    { 
      id: '5', 
      title: 'Гарри Поттер и Тайная комната', 
      author: 'Дж.К. Роулинг', 
      genre: 'Фэнтези', 
      rating: 4.9, 
      description: 'Вторая книга из серии о юном волшебнике Гарри Поттере, наполненная загадками и магией.', 
      publisher: 'Росмэн', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/c/c5/Harry_Potter_and_the_Chamber_of_Secrets.jpg' 
    },
    { 
      id: '6', 
      title: 'Гарри Поттер и Дары Смерти', 
      author: 'Дж.К. Роулинг', 
      genre: 'Фэнтези', 
      rating: 5.0, 
      description: 'Заключительная книга о Гарри Поттере, в которой решается судьба волшебного мира.', 
      publisher: 'Росмэн', 
      img: 'https://avatars.mds.yandex.net/i?id=462d7cd572bb38689675405ba98fe7e3_l-3591326-images-thumbs&n=13' 
    },
    { 
      id: '7', 
      title: 'Мастер и Маргарита', 
      author: 'Михаил Булгаков', 
      genre: 'Мистика', 
      rating: 4.9, 
      description: 'Один из самых известных романов в русской литературе, исследующий вечные темы добра и зла.', 
      publisher: 'АСТ', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/a/a1/Master_i_Margarita_book_cover.jpg' 
    },
    { 
      id: '8', 
      title: 'Анна Каренина', 
      author: 'Лев Толстой', 
      genre: 'Роман', 
      rating: 4.8, 
      description: 'Классика русской литературы, рассказывающая о судьбе женщины, оказавшейся на перепутье между долгом и любовью.', 
      publisher: 'Терра', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/a/a2/Anna_Karenina_cover_1877.jpg' 
    },
    { 
      id: '9', 
      title: 'Оно', 
      author: 'Стивен Кинг', 
      genre: 'Ужасы', 
      rating: 4.7, 
      description: 'Зловещий роман о группе друзей, которые сталкиваются с древним злом, проявляющимся в виде клоуна.', 
      publisher: 'АСТ', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/4/49/Stephen_King_It_cover.jpg' 
    },
    { 
      id: '10', 
      title: 'Шерлок Холмс', 
      author: 'Артур Конан Дойл', 
      genre: 'Криминал', 
      rating: 4.8, 
      description: 'Мистические расследования знаменитого сыщика Шерлока Холмса.', 
      publisher: 'Эксмо', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/4/43/Sherlock_Holmes.jpg' 
    },
    { 
      id: '11', 
      title: 'Девушка с татуировкой дракона', 
      author: 'Стиг Ларссон', 
      genre: 'Триллер', 
      rating: 4.6, 
      description: 'Запутанный криминальный триллер о расследовании исчезновения девушки и секретах её семьи.', 
      publisher: 'Азбука', 
      img: 'https://upload.wikimedia.org/wikipedia/ru/7/7b/The_Girl_with_the_Dragon_Tattoo_%28cover%29.jpg' 
    }
  ];
  

const routes = [
  { path: '/', component: List, props: true },
  { path: '/book/:id', component: Book, props: route => ({ book: books.find(b => b.id === route.params.id) }) }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

const app = createApp(App);
app.provide('books', books);
app.use(router);
app.mount('#app');