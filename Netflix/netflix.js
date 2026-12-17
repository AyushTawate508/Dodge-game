const movieContainer = document.querySelector("#movie-container");
const listContainer = document.querySelector("#list-container");
const search = document.querySelector("#search");
const filterBtns = document.querySelectorAll(".filter-btn");

const modal = document.querySelector("#trailer-modal");
const closeModal = document.querySelector("#close-modal");
const trailerTitle = document.querySelector("#trailer-title");
const trailerMessage = document.querySelector("#trailer-message");
const trailerLink = document.querySelector("#trailer-link");

// Movie Data

const movies = [
    {
        id: 1,
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        emoji: "🌀"
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        emoji: "🦇"
    },
    {
        id: 3,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        emoji: "🚀"
    },
    {
        id: 4,
        title: "The Lion King",
        genre: "Animation",
        year: 1994,
        emoji: "🦁"
    },
    {
        id: 5,
        title: "Titanic",
        genre: "Drama",
        year: 1997,
        emoji: "🚢"
    },
    {
        id: 6,
        title: "Avengers: Endgame",
        genre: "Action",
        year: 2019,
        emoji: "⚡"
    },
    {
        id: 7,
        title: "Toy Story",
        genre: "Animation",
        year: 1995,
        emoji: "🤠"
    },
    {
        id: 8,
        title: "The Pursuit of Happyness",
        genre: "Drama",
        year: 2006,
        emoji: "🎓"
    }
];

// My List

let myList = [];

try {
    const savedList = JSON.parse(localStorage.getItem("myMovieList"));

    if (Array.isArray(savedList)) {
        myList = savedList.filter((id) =>
            movies.some((movie) => movie.id === id)
        );
    }
} catch (error) {
    myList = [];
}

let selectedGenre = "All";

// Create Movie Card

function createMovieCard(movie) {

    const card = document.createElement("div");
    card.classList.add("movie-card");

    const isSaved = myList.includes(movie.id);

    card.innerHTML = `
        <div class="poster">${movie.emoji}</div>

        <div class="movie-info">
            <h3>${movie.title}</h3>
            <p>${movie.genre} | ${movie.year}</p>

            <div class="movie-actions">
                <button class="play-btn">▶ Trailer</button>

                <button class="list-btn">
                    ${isSaved ? "✓ Saved" : "+ My List"}
                </button>
            </div>
        </div>
    `;

    card.querySelector(".play-btn").addEventListener("click", () => {
        showTrailer(movie);
    });

    card.querySelector(".list-btn").addEventListener("click", () => {
        toggleMyList(movie.id);
    });

    return card;
}

// Display Movies

function displayMovies() {

    movieContainer.innerHTML = "";

    const searchValue = search.value.toLowerCase().trim();

    const filteredMovies = movies.filter((movie) => {

        const matchesSearch = movie.title.toLowerCase()
            .includes(searchValue);

        const matchesGenre = selectedGenre === "All"
            || movie.genre === selectedGenre;

        return matchesSearch && matchesGenre;
    });

    if (filteredMovies.length === 0) {
        movieContainer.innerText = "No movies found!";
        return;
    }

    filteredMovies.forEach((movie) => {
        movieContainer.appendChild(createMovieCard(movie));
    });
}

// Add or Remove from My List

function toggleMyList(id) {

    if (myList.includes(id)) {
        myList = myList.filter((movieId) => movieId !== id);
    } else {
        myList.push(id);
    }

    localStorage.setItem("myMovieList", JSON.stringify(myList));

    displayMovies();
    displayMyList();
}

// Display My List

function displayMyList() {

    listContainer.innerHTML = "";

    const savedMovies = movies.filter((movie) =>
        myList.includes(movie.id)
    );

    if (savedMovies.length === 0) {
        listContainer.innerText = "Your list is empty!";
        return;
    }

    savedMovies.forEach((movie) => {
        listContainer.appendChild(createMovieCard(movie));
    });
}

// Trailer Preview

function showTrailer(movie) {

    trailerTitle.innerText = movie.title;

    trailerMessage.innerText =
        "Find a trailer for " + movie.title + " on YouTube.";

    const query = encodeURIComponent(movie.title + " official trailer");

    trailerLink.href =
        "https://www.youtube.com/results?search_query=" + query;

    modal.hidden = false;
}

// Close Modal

function hideTrailer() {
    modal.hidden = true;
}

closeModal.addEventListener("click", hideTrailer);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        hideTrailer();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        hideTrailer();
    }
});

// Search Movies

search.addEventListener("input", () => {
    displayMovies();
});

// Filter Movies

filterBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        selectedGenre = btn.dataset.genre;

        filterBtns.forEach((button) => {
            button.classList.remove("active");
        });

        btn.classList.add("active");

        displayMovies();
    });
});

// Start App

displayMovies();
displayMyList();
