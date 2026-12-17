const songContainer = document.querySelector("#song-container");
const search = document.querySelector("#search");

const homeBtn = document.querySelector("#home-btn");
const likedBtn = document.querySelector("#liked-btn");
const libraryBtn = document.querySelector("#library-btn");

const songUpload = document.querySelector("#song-upload");
const sectionTitle = document.querySelector("#section-title");

const audio = document.querySelector("#audio");

const playBtn = document.querySelector("#play-btn");
const nextBtn = document.querySelector("#next-btn");
const prevBtn = document.querySelector("#prev-btn");

const progress = document.querySelector("#progress");
const volume = document.querySelector("#volume");

const currentTitle = document.querySelector("#current-title");
const currentArtist = document.querySelector("#current-artist");
const currentImage = document.querySelector("#current-image");

const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");

// Songs added by the user

let songs = [];

let likedSongs = [];

let currentIndex = -1;

let currentView = "home";

// Display Songs

function displaySongs() {

    songContainer.innerHTML = "";

    const searchValue = search.value.toLowerCase().trim();

    const filteredSongs = songs.filter((song) => {

        const matchesSearch =
            song.name.toLowerCase().includes(searchValue);

        const matchesView =
            currentView !== "liked" ||
            likedSongs.includes(song.id);

        return matchesSearch && matchesView;
    });

    if (filteredSongs.length === 0) {

        const message = document.createElement("p");

        message.innerText = songs.length === 0
            ? "No songs yet! Click Add Songs to select music from your computer."
            : "No songs found!";

        songContainer.appendChild(message);

        return;
    }

    filteredSongs.forEach((song) => {

        const card = document.createElement("div");

        card.classList.add("song-card");

        card.innerHTML = `
            <div class="song-image">🎵</div>

            <h3></h3>

            <p>My Music</p>

            <div class="song-buttons">
                <button class="song-play">▶ Play</button>
                <button class="song-like">
                    ${likedSongs.includes(song.id) ? "❤️" : "🤍"}
                </button>
            </div>
        `;

        card.querySelector("h3").innerText = song.name;

        card.querySelector(".song-play").addEventListener("click", () => {

            const index = songs.findIndex((item) => item.id === song.id);

            if (index === currentIndex) {
                togglePlay();
            } else {
                playSong(index);
            }
        });

        card.querySelector(".song-like").addEventListener("click", () => {
            toggleLike(song.id);
        });

        songContainer.appendChild(card);
    });
}

// Upload Songs

let nextSongId = 1;

songUpload.addEventListener("change", () => {

    const files = Array.from(songUpload.files);

    files.forEach((file) => {

        if (!file.type.startsWith("audio/")) {
            return;
        }

        const song = {
            id: nextSongId++,
            name: file.name.replace(/\.[^/.]+$/, ""),
            url: URL.createObjectURL(file)
        };

        songs.push(song);
    });

    currentView = "home";
    sectionTitle.innerText = "Your Music";

    search.value = "";

    displaySongs();

    // Allows selecting the same files again
    songUpload.value = "";
});

// Play Song

function playSong(index) {

    if (index < 0 || index >= songs.length) {
        return;
    }

    currentIndex = index;

    const song = songs[currentIndex];

    audio.src = song.url;

    currentTitle.innerText = song.name;
    currentArtist.innerText = "My Music";
    currentImage.innerText = "🎵";

    progress.value = 0;
    currentTime.innerText = "0:00";
    duration.innerText = "0:00";

    audio.play().then(() => {
        playBtn.innerText = "⏸️";
    }).catch(() => {
        playBtn.innerText = "▶️";
        alert("Could not play this audio file.");
    });
}

// Play and Pause

function togglePlay() {

    if (currentIndex === -1) {

        if (songs.length > 0) {
            playSong(0);
        } else {
            alert("Please add songs first!");
        }

        return;
    }

    if (audio.paused) {

        audio.play().then(() => {
            playBtn.innerText = "⏸️";
        }).catch(() => {
            alert("Could not play this audio file.");
        });

    } else {

        audio.pause();
        playBtn.innerText = "▶️";

    }
}

playBtn.addEventListener("click", togglePlay);

// Next Song

function nextSong() {

    if (songs.length === 0) return;

    const nextIndex = (currentIndex + 1) % songs.length;

    playSong(nextIndex);
}

nextBtn.addEventListener("click", nextSong);

// Previous Song

function previousSong() {

    if (songs.length === 0) return;

    const previousIndex =
        (currentIndex - 1 + songs.length) % songs.length;

    playSong(previousIndex);
}

prevBtn.addEventListener("click", previousSong);

// Auto Play Next Song

audio.addEventListener("ended", () => {
    nextSong();
});

// Format Time

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return minutes + ":" + String(secs).padStart(2, "0");
}

// Update Progress Bar

audio.addEventListener("timeupdate", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.innerText = formatTime(audio.currentTime);

        duration.innerText = formatTime(audio.duration);
    }
});

// Update Duration

audio.addEventListener("loadedmetadata", () => {

    duration.innerText = formatTime(audio.duration);
});

// Seek Music

progress.addEventListener("input", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Volume Control

audio.volume = 0.7;

volume.addEventListener("input", () => {

    audio.volume = volume.value / 100;
});

// Like Songs

function toggleLike(id) {

    if (likedSongs.includes(id)) {

        likedSongs = likedSongs.filter((songId) => songId !== id);

    } else {

        likedSongs.push(id);

    }

    displaySongs();
}

// Search Songs

search.addEventListener("input", () => {
    displaySongs();
});

// Home

homeBtn.addEventListener("click", () => {

    currentView = "home";

    sectionTitle.innerText = "Your Music";

    displaySongs();
});

// Liked Songs

likedBtn.addEventListener("click", () => {

    currentView = "liked";

    sectionTitle.innerText = "❤️ Liked Songs";

    displaySongs();
});

// My Library

libraryBtn.addEventListener("click", () => {

    currentView = "home";

    sectionTitle.innerText = "🎵 My Library";

    displaySongs();
});

// Update Button When Audio Pauses

audio.addEventListener("pause", () => {
    playBtn.innerText = "▶️";
});

audio.addEventListener("play", () => {
    playBtn.innerText = "⏸️";
});

// Initial Display

displaySongs();