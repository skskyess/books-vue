<template>
    <div>
        <div class="main">
            <div class="genre">
                <div class="genre-text">
                    <p>Жанры</p>
                    <span>Сбросить</span>
                </div>
                <p class="filter">Фильтр по жанрам</p>
                <div class="filter-container">
                    <div class="genres-list">
                        <label v-for="genre in uniqueGenres" :key="genre" class="genre-item">
                            <input type="checkbox" v-model="selectedGenresTemp" :value="genre" />
                            {{ genre }}
                        </label>
                    </div>
                    <button @click="applyFilter" class="btn">Выбрать</button>
                </div>

            </div>
            <div>
                <input type="text" class="search" placeholder="Поиск по названию">
                <ul class="book-list">
                    <li v-for="book in filteredBooks" :key="book.id">
                        <router-link :to="`/book/${book.id}`">
                            <img :src="book.img" :alt="book.title">
                            <p>{{ book.author }}</p>
                            <h3>{{ book.title }}</h3>
                        </router-link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedGenres: [],
            selectedGenresTemp: [],
            books: [
                { id: '1', title: 'Преступление и наказание', author: 'Фёдор Достоевский', img: 'https://cdn1.ozone.ru/s3/multimedia-t/6008637185.jpg', genre: 'Драма' },
                { id: '2', title: '1984', author: 'Джордж Оруэлл', img: 'https://avatars.mds.yandex.net/get-mpic/4525599/img_id4674313862181824673.jpeg/orig', genre: 'Фантастика' },
                { id: '3', title: 'Гордость и предубеждение', author: 'Джейн Остин', img: 'https://cdn1.ozone.ru/s3/multimedia-9/6425866149.jpg', genre: 'Роман' },
                {
                    id: '4',
                    title: 'Голодные игры',
                    author: 'Сьюзен Коллинз',
                    img: 'https://avatars.mds.yandex.net/get-mpic/7981123/img_id2743596268859661959.jpeg/orig',
                    genre: 'Боевик'
                },
                {
                    id: '5',
                    title: 'Гарри Поттер и Тайная комната',
                    author: 'Дж.К. Роулинг',
                    img: 'https://ir.ozone.ru/s3/multimedia-2/c700/6379598186.jpg',
                    genre: 'Фэнтези'
                }
            ]
        };
    },
    computed: {
        uniqueGenres() {
            return [...new Set(this.books.map(book => book.genre))];
        },
        filteredBooks() {
            return this.selectedGenres.length
                ? this.books.filter(book => this.selectedGenres.includes(book.genre))
                : this.books;
        }
    },
    methods: {
        applyFilter() {
            this.selectedGenres = [...this.selectedGenresTemp];
        }
    }
};
</script>

<style>
* {
    margin: 0;
    padding: 0;
}

img {
    width: auto;
    height: 250px;
}

.main {
    display: flex;
    margin: 20px;
}

.genre-text {
    display: flex;
    justify-content: space-between;
    width: 250px;
    border-radius: 10px;
    background-color: #e3e3e3;
    padding: 10px 20px;
    margin-bottom: 20px;
}

.genre-text p {
    font-weight: 600;
    font-size: 24px;
}

.genre-text span {
    margin-top: 5px;
}

.filter {
    font-size: 20px;
    margin-bottom: 20px;
}

.genre {
    margin-right: 50px;
}

.genres-list {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: 20px;
    font-size: 20px;
}

.filter-container {
    background-color: #e3e3e3;
    padding: 40px 20px;
    height: 70vh;
    border-radius: 10px;
}

.btn {
    padding: 10px 30px;
    background-color: rgb(86, 37, 133);
    color: white;
    border: none;
    border-radius: 10px;
    margin-top: 20px;
}

.search {
    padding: 10px;
    font-size: 16px;
    color: #ccc;
    border-radius: 10px;
    width: 1000px;
}

.book-list {
    margin-top: 50px;
    display: flex;
    flex-wrap: wrap;
    gap: 50px;
    list-style: none;
}
</style>