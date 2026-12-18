// SELECT ELEMENTS

const postsSection = document.querySelector("#postsSection");
const editorSection = document.querySelector("#editorSection");
const viewSection = document.querySelector("#viewSection");

const postsContainer = document.querySelector("#postsContainer");

const blogForm = document.querySelector("#blogForm");

const blogTitle = document.querySelector("#blogTitle");
const blogAuthor = document.querySelector("#blogAuthor");
const blogCategory = document.querySelector("#blogCategory");
const blogImage = document.querySelector("#blogImage");
const blogContent = document.querySelector("#blogContent");

const searchInput = document.querySelector("#searchInput");

const totalPosts = document.querySelector("#totalPosts");
const publishedPosts = document.querySelector("#publishedPosts");
const draftPosts = document.querySelector("#draftPosts");

const editorTitle = document.querySelector("#editorTitle");


// LOAD SAVED BLOGS

function loadBlogs() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("blogifyPosts")
        );

        return Array.isArray(saved)
            ? saved.filter(post =>
                post &&
                typeof post === "object" &&
                typeof post.id === "number" &&
                typeof post.title === "string" &&
                typeof post.content === "string" &&
                typeof post.author === "string" &&
                (post.status === "Published" ||
                 post.status === "Draft")
            )
            : [];

    } catch (error) {

        return [];

    }

}

let blogs = loadBlogs();

let editingId = null;

let currentFilter = "All";


// SAVE BLOGS

function saveBlogs() {

    try {

        localStorage.setItem(
            "blogifyPosts",
            JSON.stringify(blogs)
        );

    } catch (error) {

        alert("Unable to save. Browser storage may be full.");

    }

}


// ESCAPE TEXT FOR HTML

function escapeHTML(text) {

    return String(text ?? "").replace(/[&<>"']/g, char => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });

}


// SHOW POSTS PAGE

function showPosts(filter = "All") {

    currentFilter = filter;

    postsSection.classList.remove("hidden");
    editorSection.classList.add("hidden");
    viewSection.classList.add("hidden");

    document.querySelector("#sectionTitle").innerText =
        filter === "All" ? "All Blog Posts" : filter + " Posts";

    renderBlogs();

    window.scrollTo(0, 0);

}


// UPDATE DASHBOARD

function updateDashboard() {

    totalPosts.innerText = blogs.length;

    publishedPosts.innerText = blogs.filter(blog => {
        return blog.status === "Published";
    }).length;

    draftPosts.innerText = blogs.filter(blog => {
        return blog.status === "Draft";
    }).length;

}


// CREATE BLOG CARD

function createBlogCard(blog) {

    const imageHTML = blog.image
        ? `<img src="${escapeHTML(blog.image)}" alt="Blog image" loading="lazy">`
        : "";

    const preview = blog.content.length > 110
        ? blog.content.slice(0, 110) + "..."
        : blog.content;

    return `
        <article class="blog-card">

            ${imageHTML}

            <div class="blog-info">

                <span class="category">
                    ${escapeHTML(blog.category)}
                </span>

                <h3>${escapeHTML(blog.title)}</h3>

                <p>
                    By ${escapeHTML(blog.author)}
                    | ${escapeHTML(blog.date)}
                </p>

                <p>${escapeHTML(preview)}</p>

                <p class="status">
                    ${blog.status === "Published"
                        ? "🟢 Published"
                        : "🟡 Draft"}
                </p>

                <div class="blog-buttons">

                    <button
                        class="view-btn"
                        data-id="${blog.id}"
                    >
                        View
                    </button>

                    <button
                        class="edit-btn"
                        data-id="${blog.id}"
                    >
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        data-id="${blog.id}"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </article>
    `;

}


// DISPLAY BLOGS

function renderBlogs() {

    const search = searchInput.value.toLowerCase().trim();

    const filtered = blogs.filter(blog => {

        const matchesFilter =
            currentFilter === "All" ||
            blog.status === currentFilter;

        const matchesSearch =
            blog.title.toLowerCase().includes(search) ||
            blog.author.toLowerCase().includes(search) ||
            blog.category.toLowerCase().includes(search);

        return matchesFilter && matchesSearch;

    });

    postsContainer.innerHTML = filtered.length
        ? filtered.map(createBlogCard).join("")
        : "<p>No blog posts found.</p>";

    updateDashboard();

}


// OPEN CREATE FORM

function createNewPost() {

    editingId = null;

    blogForm.reset();

    editorTitle.innerText = "Create New Post";

    postsSection.classList.add("hidden");
    viewSection.classList.add("hidden");

    editorSection.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// EDIT BLOG

function editBlog(id) {

    const blog = blogs.find(item => item.id === id);

    if (!blog) return;

    editingId = id;

    blogTitle.value = blog.title;
    blogAuthor.value = blog.author;
    blogCategory.value = blog.category;
    blogImage.value = blog.image;
    blogContent.value = blog.content;

    editorTitle.innerText = "Edit Blog Post";

    postsSection.classList.add("hidden");
    viewSection.classList.add("hidden");

    editorSection.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// CREATE OR UPDATE BLOG

function savePost(status) {

    if (!blogForm.reportValidity()) return;

    const title = blogTitle.value.trim();
    const author = blogAuthor.value.trim();
    const category = blogCategory.value;
    const image = blogImage.value.trim();
    const content = blogContent.value.trim();

    if (!title || !author || !content) {

        alert("Please fill all required fields.");

        return;

    }

    if (editingId !== null) {

        const blog = blogs.find(item => {
            return item.id === editingId;
        });

        if (!blog) return;

        blog.title = title;
        blog.author = author;
        blog.category = category;
        blog.image = image;
        blog.content = content;
        blog.status = status;
        blog.updatedAt = new Date().toLocaleDateString();

    } else {

        const newBlog = {

            id: Date.now(),

            title: title,

            author: author,

            category: category,

            image: image,

            content: content,

            status: status,

            date: new Date().toLocaleDateString()

        };

        blogs.unshift(newBlog);

    }

    saveBlogs();

    editingId = null;

    blogForm.reset();

    showPosts("All");

}


// PUBLISH BLOG

blogForm.addEventListener("submit", event => {

    event.preventDefault();

    savePost("Published");

});


// SAVE DRAFT

document.querySelector("#saveDraftBtn")
    .addEventListener("click", () => {

        savePost("Draft");

    });


// VIEW COMPLETE BLOG

function viewBlog(id) {

    const blog = blogs.find(item => item.id === id);

    if (!blog) return;

    document.querySelector("#viewTitle").innerText =
        blog.title;

    document.querySelector("#viewInfo").innerText =
        "By " + blog.author +
        " | " + blog.date +
        " | " + blog.category +
        " | " + blog.status;

    document.querySelector("#viewContent").innerText =
        blog.content;

    const image = document.querySelector("#viewImage");

    if (blog.image) {

        image.src = blog.image;
        image.classList.remove("hidden");

    } else {

        image.removeAttribute("src");
        image.classList.add("hidden");

    }

    postsSection.classList.add("hidden");
    editorSection.classList.add("hidden");

    viewSection.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// DELETE BLOG

function deleteBlog(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    blogs = blogs.filter(blog => {
        return blog.id !== id;
    });

    saveBlogs();

    renderBlogs();

}


// BLOG CARD BUTTON EVENTS

document.addEventListener("click", event => {

    const viewBtn = event.target.closest(".view-btn");
    const editBtn = event.target.closest(".edit-btn");
    const deleteBtn = event.target.closest(".delete-btn");

    if (viewBtn) {

        viewBlog(Number(viewBtn.dataset.id));

    }

    if (editBtn) {

        editBlog(Number(editBtn.dataset.id));

    }

    if (deleteBtn) {

        deleteBlog(Number(deleteBtn.dataset.id));

    }

});


// SEARCH POSTS

searchInput.addEventListener("input", () => {

    renderBlogs();

});


// NAVIGATION

document.querySelector("#homeBtn")
    .addEventListener("click", () => {

        showPosts("All");

    });

document.querySelector("#allBtn")
    .addEventListener("click", () => {

        showPosts("All");

    });

document.querySelector("#draftBtn")
    .addEventListener("click", () => {

        showPosts("Draft");

    });

document.querySelector("#createBtn")
    .addEventListener("click", createNewPost);

document.querySelector("#startBtn")
    .addEventListener("click", createNewPost);

document.querySelector("#cancelBtn")
    .addEventListener("click", () => {

        editingId = null;

        showPosts("All");

    });

document.querySelector("#backBtn")
    .addEventListener("click", () => {

        showPosts(currentFilter);

    });


// START APP

showPosts("All");