// SELECT ELEMENTS

const homePage = document.querySelector("#homePage");
const coursesPage = document.querySelector("#coursesPage");
const learningPage = document.querySelector("#learningPage");
const lessonPage = document.querySelector("#lessonPage");
const certificatePage = document.querySelector("#certificatePage");

const homeCourses = document.querySelector("#homeCourses");
const allCourses = document.querySelector("#allCourses");
const myCourses = document.querySelector("#myCourses");

const searchCourse = document.querySelector("#searchCourse");

const totalCourses = document.querySelector("#totalCourses");
const enrolledCourses = document.querySelector("#enrolledCourses");
const completedCourses = document.querySelector("#completedCourses");

const courseTitle = document.querySelector("#courseTitle");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonDescription = document.querySelector("#lessonDescription");

const lessonList = document.querySelector("#lessonList");
const lessonProgress = document.querySelector("#lessonProgress");
const progressText = document.querySelector("#progressText");

const completeLessonBtn = document.querySelector("#completeLessonBtn");
const nextLessonBtn = document.querySelector("#nextLessonBtn");
const certificateBtn = document.querySelector("#certificateBtn");


// COURSE DATA

const courses = [
    {
        id: 1,
        title: "HTML Complete Course",
        icon: "🌐",
        color: "html-bg",
        description: "Learn HTML from beginner to advanced.",
        lessons: [
            {
                title: "Introduction to HTML",
                content: `HTML stands for HyperText Markup Language.

HTML is used to create the structure of web pages.

A basic HTML page contains:

<html>
<head>
<title>My Website</title>
</head>
<body>
<h1>Hello World</h1>
</body>
</html>`
            },
            {
                title: "HTML Headings",
                content: `HTML provides six heading levels.

<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>

Heading 1 is the largest heading.`
            },
            {
                title: "HTML Forms",
                content: `HTML forms collect information from users.

Example:

<form>
<input type="text" placeholder="Enter Name">
<button>Submit</button>
</form>`
            },
            {
                title: "HTML Tables",
                content: `Tables display information in rows and columns.

Important tags:

<table>
<tr>
<th>
<td>`
            }
        ]
    },

    {
        id: 2,
        title: "CSS Complete Course",
        icon: "🎨",
        color: "css-bg",
        description: "Learn CSS styling, layouts and animations.",
        lessons: [
            {
                title: "Introduction to CSS",
                content: `CSS stands for Cascading Style Sheets.

CSS controls colors, fonts, backgrounds and layouts.

Example:

h1 {
    color: blue;
}`
            },
            {
                title: "CSS Selectors",
                content: `CSS selectors select HTML elements.

Examples:

p {
    color: red;
}

.box {
    background: yellow;
}

#title {
    font-size: 30px;
}`
            },
            {
                title: "CSS Flexbox",
                content: `Flexbox helps arrange elements.

Example:

.container {
    display: flex;
    justify-content: center;
    align-items: center;
}`
            },
            {
                title: "CSS Grid",
                content: `CSS Grid creates responsive layouts.

Example:

.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}`
            }
        ]
    },

    {
        id: 3,
        title: "JavaScript Complete Course",
        icon: "⚡",
        color: "js-bg",
        description: "Master JavaScript fundamentals and DOM.",
        lessons: [
            {
                title: "JavaScript Variables",
                content: `Variables store values.

Example:

let name = "Ayush";

const age = 20;

console.log(name);`
            },
            {
                title: "JavaScript Functions",
                content: `Functions perform specific tasks.

Example:

function greet() {
    console.log("Hello");
}

greet();`
            },
            {
                title: "JavaScript Arrays",
                content: `Arrays store multiple values.

Example:

let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits[0]);`
            },
            {
                title: "DOM Manipulation",
                content: `DOM allows JavaScript to change HTML.

Example:

const title = document.querySelector("#title");

title.innerText = "Hello Ayush";`
            },
            {
                title: "Event Listeners",
                content: `Event listeners respond to user actions.

Example:

const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
    alert("Button Clicked");
});`
            }
        ]
    },

    {
        id: 4,
        title: "Python Programming",
        icon: "🐍",
        color: "python-bg",
        description: "Learn Python programming from scratch.",
        lessons: [
            {
                title: "Python Introduction",
                content: `Python is a programming language.

Example:

print("Hello World")`
            },
            {
                title: "Python Variables",
                content: `Variables store information.

Example:

name = "Ayush"

age = 20

print(name)`
            },
            {
                title: "Python Conditions",
                content: `Conditions make decisions.

Example:

age = 18

if age >= 18:
    print("Adult")
else:
    print("Minor")`
            },
            {
                title: "Python Loops",
                content: `Loops repeat instructions.

Example:

for i in range(5):
    print(i)`
            }
        ]
    },

    {
        id: 5,
        title: "React JS Basics",
        icon: "⚛️",
        color: "react-bg",
        description: "Introduction to React components and state.",
        lessons: [
            {
                title: "Introduction to React",
                content: `React is a JavaScript library for building user interfaces.

It uses reusable components.`
            },
            {
                title: "React Components",
                content: `Components are reusable UI elements.

Example:

function App() {
    return <h1>Hello World</h1>;
}`
            },
            {
                title: "React Props",
                content: `Props pass data between components.

Example:

function Welcome({name}) {
    return <h1>Hello {name}</h1>;
}`
            },
            {
                title: "React State",
                content: `State stores values within a component.

Example:

const [count, setCount] = useState(0);`
            }
        ]
    }
];


// LOCAL STORAGE

function loadData() {

    try {
        const saved = JSON.parse(
            localStorage.getItem("learnHubProgress")
        );

        if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
            return {};
        }

        const clean = {};

        courses.forEach(course => {

            const values = saved[course.id];

            if (Array.isArray(values)) {

                clean[course.id] = [
                    ...new Set(
                        values.filter(index =>
                            Number.isInteger(index) &&
                            index >= 0 &&
                            index < course.lessons.length
                        )
                    )
                ];

            }

        });

        return clean;

    } catch (error) {
        return {};
    }
}

let progress = loadData();

let currentCourse = null;
let currentLesson = 0;


// SAVE PROGRESS

function saveProgress() {

    try {
        localStorage.setItem(
            "learnHubProgress",
            JSON.stringify(progress)
        );
    } catch (error) {
        console.warn("Could not save progress:", error);
    }

}


// SWITCH PAGES

function showPage(page) {

    const pages = [
        homePage,
        coursesPage,
        learningPage,
        lessonPage,
        certificatePage
    ];

    pages.forEach(p => {
        p.classList.add("hidden");
    });

    page.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// CALCULATE PROGRESS

function getCourseProgress(course) {

    const completed = progress[course.id] || [];

    return Math.round(
        completed.length / course.lessons.length * 100
    );

}


// COURSE CARD

function createCourseCard(course) {

    const enrolled = Object.prototype.hasOwnProperty.call(
        progress,
        course.id
    );

    const percentage = getCourseProgress(course);

    let buttonText = "Enroll Now";

    if (enrolled) {
        buttonText = percentage === 100
            ? "Review Course"
            : "Continue Learning";
    }

    return `
        <div class="course-card">

            <div class="course-image ${course.color}">
                ${course.icon}
            </div>

            <div class="course-info">

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <p>📚 ${course.lessons.length} Lessons</p>

                <div class="progress-bar">
                    <div style="width:${percentage}%"></div>
                </div>

                <p>${percentage}% Completed</p>

                <button
                    class="open-course"
                    data-id="${course.id}"
                >
                    ${buttonText}
                </button>

            </div>

        </div>
    `;
}


// DISPLAY COURSES

function renderCourses() {

    homeCourses.innerHTML = courses
        .slice(0, 3)
        .map(createCourseCard)
        .join("");

    allCourses.innerHTML = courses
        .map(createCourseCard)
        .join("");

}


// DASHBOARD

function updateDashboard() {

    totalCourses.innerText = courses.length;

    enrolledCourses.innerText =
        Object.keys(progress).length;

    const completed = courses.filter(course => {
        return getCourseProgress(course) === 100 &&
               Object.prototype.hasOwnProperty.call(
                   progress,
                   course.id
               );
    });

    completedCourses.innerText = completed.length;

}


// ENROLL COURSE

function openCourse(id) {

    const course = courses.find(course => course.id === id);

    if (!course) return;

    currentCourse = course;

    if (!Object.prototype.hasOwnProperty.call(progress, id)) {
        progress[id] = [];
        saveProgress();
    }

    const firstIncomplete = course.lessons.findIndex(
        (lesson, index) => !progress[id].includes(index)
    );

    currentLesson = firstIncomplete === -1
        ? 0
        : firstIncomplete;

    renderLesson();

    showPage(lessonPage);

}


// DISPLAY LESSON

function renderLesson() {

    if (!currentCourse) return;

    const lesson = currentCourse.lessons[currentLesson];

    courseTitle.innerText = currentCourse.title;

    lessonTitle.innerText = lesson.title;

    lessonDescription.innerText = lesson.content;

    const completed = progress[currentCourse.id];

    lessonList.innerHTML = currentCourse.lessons
        .map((item, index) => {

            const isCompleted = completed.includes(index);

            return `
                <div
                    class="lesson-item
                    ${index === currentLesson ? "active" : ""}
                    ${isCompleted ? "completed" : ""}"
                    data-index="${index}"
                    tabindex="0"
                    role="button"
                >
                    ${isCompleted ? "✅" : "📖"}
                    ${index + 1}. ${item.title}
                </div>
            `;

        }).join("");

    const percentage = getCourseProgress(currentCourse);

    lessonProgress.style.width = percentage + "%";

    progressText.innerText = percentage + "% Completed";

    if (completed.includes(currentLesson)) {

        completeLessonBtn.innerText = "✅ Completed";
        completeLessonBtn.disabled = true;

    } else {

        completeLessonBtn.innerText = "Mark as Completed ✓";
        completeLessonBtn.disabled = false;

    }

    nextLessonBtn.disabled =
        currentLesson === currentCourse.lessons.length - 1;

    if (percentage === 100) {

        certificateBtn.classList.remove("hidden");

    } else {

        certificateBtn.classList.add("hidden");

    }

}


// MARK LESSON COMPLETED

completeLessonBtn.addEventListener("click", () => {

    if (!currentCourse) return;

    const completed = progress[currentCourse.id];

    if (!completed.includes(currentLesson)) {

        completed.push(currentLesson);

        saveProgress();

    }

    renderLesson();
    updateDashboard();
    renderCourses();

});


// NEXT LESSON

nextLessonBtn.addEventListener("click", () => {

    if (!currentCourse) return;

    if (currentLesson < currentCourse.lessons.length - 1) {

        currentLesson++;

        renderLesson();

    }

});


// SELECT LESSON FROM SIDEBAR

lessonList.addEventListener("click", (e) => {

    const item = e.target.closest(".lesson-item");

    if (!item) return;

    currentLesson = Number(item.dataset.index);

    renderLesson();

});

lessonList.addEventListener("keydown", (e) => {

    if (e.key !== "Enter" && e.key !== " ") return;

    const item = e.target.closest(".lesson-item");

    if (!item) return;

    e.preventDefault();

    currentLesson = Number(item.dataset.index);

    renderLesson();

});


// COURSE BUTTON CLICKS

document.addEventListener("click", (e) => {

    const button = e.target.closest(".open-course");

    if (!button) return;

    const id = Number(button.dataset.id);

    openCourse(id);

});


// SEARCH COURSES

searchCourse.addEventListener("input", () => {

    const search = searchCourse.value.toLowerCase().trim();

    const filteredCourses = courses.filter(course => {

        return course.title.toLowerCase().includes(search) ||
               course.description.toLowerCase().includes(search);

    });

    allCourses.innerHTML = filteredCourses.length
        ? filteredCourses.map(createCourseCard).join("")
        : "<p>No courses found.</p>";

});


// MY LEARNING

function renderMyLearning() {

    const enrolled = courses.filter(course => {

        return Object.prototype.hasOwnProperty.call(
            progress,
            course.id
        );

    });

    if (enrolled.length === 0) {

        myCourses.innerHTML = `
            <p>You have not enrolled in any courses yet.</p>
        `;

        return;

    }

    myCourses.innerHTML = enrolled
        .map(createCourseCard)
        .join("");

}


// NAVIGATION

document.querySelector("#homeBtn")
    .addEventListener("click", () => {

        updateDashboard();
        renderCourses();
        showPage(homePage);

    });

document.querySelector("#coursesBtn")
    .addEventListener("click", () => {

        searchCourse.value = "";
        renderCourses();
        showPage(coursesPage);

    });

document.querySelector("#exploreBtn")
    .addEventListener("click", () => {

        searchCourse.value = "";
        renderCourses();
        showPage(coursesPage);

    });

document.querySelector("#myLearningBtn")
    .addEventListener("click", () => {

        renderMyLearning();
        showPage(learningPage);

    });

document.querySelector("#backBtn")
    .addEventListener("click", () => {

        renderMyLearning();
        showPage(learningPage);

    });


// CERTIFICATE

certificateBtn.addEventListener("click", () => {

    if (!currentCourse) return;

    if (getCourseProgress(currentCourse) !== 100) return;

    document.querySelector("#certificateCourse").innerText =
        currentCourse.title;

    document.querySelector("#certificateDate").innerText =
        "Date: " + new Date().toLocaleDateString();

    showPage(certificatePage);

});

document.querySelector("#certificateBackBtn")
    .addEventListener("click", () => {

        renderMyLearning();
        showPage(learningPage);

    });


// START APP

renderCourses();
updateDashboard();
showPage(homePage);