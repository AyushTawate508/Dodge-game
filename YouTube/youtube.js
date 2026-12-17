const videoContainer = document.querySelector("#video-container");
const search = document.querySelector("#search");
const searchBtn = document.querySelector("#search-btn");

const categoryBtns = document.querySelectorAll(".category-btn");

const homeBtn = document.querySelector("#home-btn");
const likedBtn = document.querySelector("#liked-btn");
const subscribedBtn = document.querySelector("#subscribed-btn");

const sectionTitle = document.querySelector("#section-title");

const modal = document.querySelector("#video-modal");
const closeModal = document.querySelector("#close-modal");

const videoTitle = document.querySelector("#video-title");
const videoPlayer = document.querySelector("#video-player");

const likeBtn = document.querySelector("#like-btn");
const subscribeBtn = document.querySelector("#subscribe-btn");

// Sample Videos
// Replace these IDs with embeddable YouTube video IDs.

const videos = [
    {
        id: 1,
        title: "Learn HTML for Beginners",
        channel: "Code Academy",
        category: "Education",
        emoji: "💻",
        videoId: "UB1O30fR-EE"
    },
    {
        id: 2,
        title: "Learn CSS Complete Course",
        channel: "Web Tutorials",
        category: "Education",
        emoji: "🎨",
        videoId: "OXGznpKZ_sA"
    },
    {
        id: 3,
        title: "JavaScript Tutorial",
        channel: "Programming World",
        category: "Technology",
        emoji: "⚡",
        videoId: "PkZNo7MFNFg"
    },
    {
        id: 4,
        title: "Relaxing Music",
        channel: "Music World",
        category: "Music",
        emoji: "🎵",
        videoId: "jfKfPfyJRdk"
    },
    {
        id: 5,
        title: "Gaming Video",
        channel: "Game Zone",
        category: "Gaming",
        emoji: "🎮",
        videoId: "M7lc1UVf-VE"
    }
];

let likedVideos = [];
let subscribedChannels = [];

let currentVideo = null;
let selectedCategory = "All";
let currentView = "home";

// Load Saved Data

try {
    likedVideos = JSON.parse(localStorage.getItem("likedVideos")) || [];
    subscribedChannels = JSON.parse(localStorage.getItem("subscribedChannels")) || [];

    if (!Array.isArray(likedVideos)) likedVideos = [];
    if (!Array.isArray(subscribedChannels)) subscribedChannels = [];
} catch (error) {
    likedVideos = [];
    subscribedChannels = [];
}

// Display Videos

function displayVideos() {

    videoContainer.innerHTML = "";

    const searchValue = search.value.toLowerCase().trim();

    const filteredVideos = videos.filter((video) => {

        const matchesSearch =
            video.title.toLowerCase().includes(searchValue) ||
            video.channel.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            video.category === selectedCategory;

        let matchesView = true;

        if (currentView === "liked") {
            matchesView = likedVideos.includes(video.id);
        }

        if (currentView === "subscriptions") {
            matchesView = subscribedChannels.includes(video.channel);
        }

        return matchesSearch && matchesCategory && matchesView;
    });

    if (filteredVideos.length === 0) {
        videoContainer.innerText = "No videos found!";
        return;
    }

    filteredVideos.forEach((video) => {

        const card = document.createElement("div");
        card.classList.add("video-card");

        card.innerHTML = `
            <div class="thumbnail">${video.emoji}</div>
            <h3>${video.title}</h3>
            <p>${video.channel}</p>
            <p>${video.category}</p>
        `;

        card.addEventListener("click", () => {
            playVideo(video);
        });

        videoContainer.appendChild(card);
    });
}

// Play Video

function playVideo(video) {

    currentVideo = video;

    videoTitle.innerText = video.title;

    videoPlayer.src =
        "https://www.youtube.com/embed/" + video.videoId;

    modal.hidden = false;

    updateButtons();
}

// Update Like and Subscribe Buttons

function updateButtons() {

    if (!currentVideo) return;

    const isLiked = likedVideos.includes(currentVideo.id);

    const isSubscribed =
        subscribedChannels.includes(currentVideo.channel);

    likeBtn.innerText = isLiked ? "👍 Liked" : "👍 Like";

    subscribeBtn.innerText = isSubscribed
        ? "✓ Subscribed"
        : "🔔 Subscribe";
}

// Like Video

likeBtn.addEventListener("click", () => {

    if (!currentVideo) return;

    if (likedVideos.includes(currentVideo.id)) {
        likedVideos = likedVideos.filter((id) => id !== currentVideo.id);
    } else {
        likedVideos.push(currentVideo.id);
    }

    localStorage.setItem("likedVideos", JSON.stringify(likedVideos));

    updateButtons();
    displayVideos();
});

// Subscribe Channel

subscribeBtn.addEventListener("click", () => {

    if (!currentVideo) return;

    const channel = currentVideo.channel;

    if (subscribedChannels.includes(channel)) {
        subscribedChannels = subscribedChannels.filter(
            (name) => name !== channel
        );
    } else {
        subscribedChannels.push(channel);
    }

    localStorage.setItem(
        "subscribedChannels",
        JSON.stringify(subscribedChannels)
    );

    updateButtons();
    displayVideos();
});

// Close Video

function hideVideo() {
    modal.hidden = true;
    videoPlayer.src = "";
    currentVideo = null;
}

closeModal.addEventListener("click", hideVideo);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        hideVideo();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
        hideVideo();
    }
});

// Search

search.addEventListener("input", displayVideos);

searchBtn.addEventListener("click", displayVideos);

// Category Filter

categoryBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        selectedCategory = btn.dataset.category;

        categoryBtns.forEach((button) => {
            button.classList.remove("active");
        });

        btn.classList.add("active");

        displayVideos();
    });
});

// Sidebar Navigation

homeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    currentView = "home";
    sectionTitle.innerText = "Recommended Videos";
    displayVideos();
});

likedBtn.addEventListener("click", (event) => {
    event.preventDefault();
    currentView = "liked";
    sectionTitle.innerText = "Liked Videos";
    displayVideos();
});

subscribedBtn.addEventListener("click", (event) => {
    event.preventDefault();
    currentView = "subscriptions";
    sectionTitle.innerText = "Subscriptions";
    displayVideos();
});

// Start App

displayVideos();