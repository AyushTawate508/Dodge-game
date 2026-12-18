const pages = [
    "homePage",
    "searchPage",
    "createPage",
    "savedPage",
    "profilePage"
];

const postsContainer = document.querySelector("#postsContainer");
const searchResults = document.querySelector("#searchResults");
const savedPosts = document.querySelector("#savedPosts");
const myPosts = document.querySelector("#myPosts");

const searchInput = document.querySelector("#searchInput");
const postImage = document.querySelector("#postImage");
const imagePreview = document.querySelector("#imagePreview");
const captionInput = document.querySelector("#captionInput");
const uploadBtn = document.querySelector("#uploadBtn");
const uploadMessage = document.querySelector("#uploadMessage");

let currentPage = "homePage";

let posts = [
    {
        id: 1,
        username: "rohan",
        avatar: "https://i.pravatar.cc/100?img=13",
        image: "https://picsum.photos/id/1018/700/600",
        caption: "Beautiful nature 🌿",
        likes: 120,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 2,
        username: "priya",
        avatar: "https://i.pravatar.cc/100?img=47",
        image: "https://picsum.photos/id/1080/700/600",
        caption: "Food lover ❤️",
        likes: 85,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 3,
        username: "alex",
        avatar: "https://i.pravatar.cc/100?img=15",
        image: "https://picsum.photos/id/1015/700/600",
        caption: "Travel diaries ✈️",
        likes: 230,
        liked: false,
        saved: false,
        comments: []
    }
];

// SWITCH PAGES

function showPage(pageId) {

    currentPage = pageId;

    pages.forEach((page) => {
        document.querySelector("#" + page)
            .classList.add("hidden");
    });

    document.querySelector("#" + pageId)
        .classList.remove("hidden");

    window.scrollTo(0, 0);

    renderCurrentPage();
}

document.querySelector("#homeBtn").addEventListener("click", () => {
    showPage("homePage");
});

document.querySelector("#searchBtn").addEventListener("click", () => {
    showPage("searchPage");
});

document.querySelector("#createBtn").addEventListener("click", () => {
    showPage("createPage");
});

document.querySelector("#savedBtn").addEventListener("click", () => {
    showPage("savedPage");
});

document.querySelector("#profileBtn").addEventListener("click", () => {
    showPage("profilePage");
});

// ESCAPE USER TEXT FOR SAFE HTML

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, (char) => {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// CREATE POST HTML

function createPostHTML(post) {

    let commentsHTML = post.comments.map((comment) => {
        return `
            <p>
                <strong>ayush:</strong>
                ${escapeHTML(comment)}
            </p>
        `;
    }).join("");

    return `
        <article class="post">

            <div class="post-header">
                <img src="${post.avatar}" alt="">
                <strong>${escapeHTML(post.username)}</strong>
            </div>

            <img
                class="post-image"
                src="${post.image}"
                alt="Post by ${escapeHTML(post.username)}"
            >

            <div class="post-actions">

                <button
                    class="like-btn"
                    data-id="${post.id}"
                    aria-label="Like post"
                >
                    ${post.liked ? "❤️" : "🤍"}
                </button>

                <button
                    class="comment-btn"
                    data-id="${post.id}"
                    aria-label="Comment"
                >
                    💬
                </button>

                <button
                    class="save-btn"
                    data-id="${post.id}"
                    aria-label="Save post"
                >
                    ${post.saved ? "🔖" : "📑"}
                </button>

            </div>

            <p class="likes">
                <strong>${post.likes} likes</strong>
            </p>

            <p class="caption">
                <strong>${escapeHTML(post.username)}</strong>
                ${escapeHTML(post.caption)}
            </p>

            <div class="comments">
                ${commentsHTML}
            </div>

            <form class="comment-box" data-id="${post.id}">
                <input
                    type="text"
                    placeholder="Add a comment..."
                    maxlength="250"
                    required
                >
                <button type="submit">Post</button>
            </form>

        </article>
    `;
}

// RENDER POSTS

function renderPosts(list, container) {

    if (list.length === 0) {
        container.innerHTML = "<p>No posts found.</p>";
        return;
    }

    container.innerHTML = list
        .map(createPostHTML)
        .join("");
}

// HOME FEED

function renderHome() {
    renderPosts(posts, postsContainer);
}

// LIKE POST

function likePost(id) {

    let post = posts.find((p) => p.id === id);

    if (!post) return;

    post.liked = !post.liked;

    if (post.liked) {
        post.likes++;
    } else {
        post.likes--;
    }

    renderCurrentPage();
}

// SAVE POST

function savePost(id) {

    let post = posts.find((p) => p.id === id);

    if (!post) return;

    post.saved = !post.saved;

    renderCurrentPage();
}

// ADD COMMENT

function addComment(id, text) {

    let post = posts.find((p) => p.id === id);

    if (!post) return;

    if (text.trim() === "") return;

    post.comments.push(text.trim());

    renderCurrentPage();
}

// HANDLE BUTTONS USING EVENT DELEGATION

document.addEventListener("click", (e) => {

    const likeBtn = e.target.closest(".like-btn");
    const saveBtn = e.target.closest(".save-btn");
    const commentBtn = e.target.closest(".comment-btn");

    if (likeBtn) {
        likePost(Number(likeBtn.dataset.id));
    }

    if (saveBtn) {
        savePost(Number(saveBtn.dataset.id));
    }

    if (commentBtn) {
        const post = commentBtn.closest(".post");
        post.querySelector(".comment-box input").focus();
    }
});

// HANDLE COMMENT SUBMISSION

document.addEventListener("submit", (e) => {

    if (!e.target.matches(".comment-box")) return;

    e.preventDefault();

    let id = Number(e.target.dataset.id);
    let input = e.target.querySelector("input");

    addComment(id, input.value);
});

// SEARCH

function renderSearch() {

    let text = searchInput.value.toLowerCase().trim();

    let filteredPosts = posts.filter((post) => {

        return (
            post.username.toLowerCase().includes(text) ||
            post.caption.toLowerCase().includes(text)
        );
    });

    renderPosts(filteredPosts, searchResults);
}

searchInput.addEventListener("input", renderSearch);

// IMAGE PREVIEW

let selectedImage = "";

postImage.addEventListener("change", () => {

    const file = postImage.files[0];

    if (!file) {
        selectedImage = "";
        imagePreview.classList.add("hidden");
        return;
    }

    if (!file.type.startsWith("image/")) {
        uploadMessage.innerText = "Please select an image file.";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        selectedImage = reader.result;
        imagePreview.src = selectedImage;
        imagePreview.classList.remove("hidden");
        uploadMessage.innerText = "";
    };

    reader.readAsDataURL(file);
});

// CREATE POST

uploadBtn.addEventListener("click", () => {

    let caption = captionInput.value.trim();

    if (!selectedImage) {
        uploadMessage.innerText = "Please select an image first.";
        return;
    }

    let newPost = {
        id: Date.now(),
        username: "ayush",
        avatar: "https://i.pravatar.cc/100?img=12",
        image: selectedImage,
        caption: caption,
        likes: 0,
        liked: false,
        saved: false,
        comments: []
    };

    posts.unshift(newPost);

    captionInput.value = "";
    postImage.value = "";
    imagePreview.src = "";
    imagePreview.classList.add("hidden");

    selectedImage = "";
    uploadMessage.innerText = "";

    showPage("homePage");
});

// SAVED POSTS

function renderSaved() {

    let saved = posts.filter((post) => post.saved);

    renderPosts(saved, savedPosts);
}

// PROFILE

function renderProfile() {

    let userPosts = posts.filter((post) => {
        return post.username === "ayush";
    });

    document.querySelector("#postCount").innerText =
        userPosts.length;

    if (userPosts.length === 0) {
        myPosts.innerHTML = "<p>No posts yet.</p>";
        return;
    }

    myPosts.innerHTML = userPosts.map((post) => {
        return `
            <img
                src="${post.image}"
                alt="My post"
            >
        `;
    }).join("");
}

// RENDER CURRENT PAGE

function renderCurrentPage() {

    if (currentPage === "homePage") {
        renderHome();
    }

    if (currentPage === "searchPage") {
        renderSearch();
    }

    if (currentPage === "savedPage") {
        renderSaved();
    }

    if (currentPage === "profilePage") {
        renderProfile();
    }
}

// STORIES

document.querySelectorAll(".story").forEach((story) => {

    story.addEventListener("click", () => {

        let username = story.dataset.user;

        alert(username + "'s story 📸");
    });
});

// START APP

showPage("homePage");