// SELECT ELEMENTS

const homePage = document.querySelector("#homePage");
const jobsPage = document.querySelector("#jobsPage");
const savedPage = document.querySelector("#savedPage");
const applicationsPage = document.querySelector("#applicationsPage");
const detailsPage = document.querySelector("#detailsPage");
const applyPage = document.querySelector("#applyPage");
const successPage = document.querySelector("#successPage");

const featuredJobs = document.querySelector("#featuredJobs");
const allJobs = document.querySelector("#allJobs");
const savedJobs = document.querySelector("#savedJobs");
const applicationsList = document.querySelector("#applicationsList");

const searchInput = document.querySelector("#searchInput");
const locationFilter = document.querySelector("#locationFilter");
const typeFilter = document.querySelector("#typeFilter");
const experienceFilter = document.querySelector("#experienceFilter");

const applicationForm = document.querySelector("#applicationForm");


// SAMPLE JOB DATA

const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "Mumbai",
        type: "Full Time",
        experience: "Fresher",
        salary: "₹3 - 5 LPA",
        icon: "💻",
        skills: "HTML, CSS, JavaScript",
        description: "Develop responsive websites and interactive user interfaces."
    },
    {
        id: 2,
        title: "JavaScript Developer",
        company: "CodeCraft",
        location: "Pune",
        type: "Full Time",
        experience: "1-3 Years",
        salary: "₹5 - 8 LPA",
        icon: "⚡",
        skills: "JavaScript, DOM, APIs",
        description: "Build dynamic web applications using JavaScript."
    },
    {
        id: 3,
        title: "Web Development Intern",
        company: "WebSphere",
        location: "Remote",
        type: "Internship",
        experience: "Fresher",
        salary: "₹10,000/month",
        icon: "🌐",
        skills: "HTML, CSS, JavaScript",
        description: "Assist developers in creating websites and web applications."
    },
    {
        id: 4,
        title: "React Developer",
        company: "Innovate Labs",
        location: "Bangalore",
        type: "Full Time",
        experience: "1-3 Years",
        salary: "₹6 - 10 LPA",
        icon: "⚛️",
        skills: "React, JavaScript, CSS",
        description: "Develop reusable React components and modern interfaces."
    },
    {
        id: 5,
        title: "Python Developer",
        company: "DataWorks",
        location: "Hyderabad",
        type: "Full Time",
        experience: "3+ Years",
        salary: "₹10 - 15 LPA",
        icon: "🐍",
        skills: "Python, Django, SQL",
        description: "Create backend services and database-driven applications."
    },
    {
        id: 6,
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "Mumbai",
        type: "Part Time",
        experience: "Fresher",
        salary: "₹15,000/month",
        icon: "🎨",
        skills: "Figma, UI Design, CSS",
        description: "Design attractive and user-friendly interfaces."
    },
    {
        id: 7,
        title: "Backend Developer",
        company: "CloudTech",
        location: "Pune",
        type: "Full Time",
        experience: "3+ Years",
        salary: "₹12 - 18 LPA",
        icon: "🖥️",
        skills: "Node.js, Express, MongoDB",
        description: "Build server-side applications and REST APIs."
    },
    {
        id: 8,
        title: "Software Testing Intern",
        company: "QualityFirst",
        location: "Remote",
        type: "Internship",
        experience: "Fresher",
        salary: "₹12,000/month",
        icon: "🧪",
        skills: "Manual Testing, Bug Reporting",
        description: "Test applications and report software bugs."
    }
];


// LOCAL STORAGE

function readStorage(key) {

    try {
        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : [];

    } catch (error) {
        return [];
    }
}

let savedJobIds = readStorage("jobConnectSaved")
    .filter(id => jobs.some(job => job.id === id));

let applications = readStorage("jobConnectApplications")
    .filter(app =>
        app &&
        typeof app === "object" &&
        jobs.some(job => job.id === app.jobId)
    );

let currentJob = null;


// SAVE DATA

function saveData() {

    try {

        localStorage.setItem(
            "jobConnectSaved",
            JSON.stringify(savedJobIds)
        );

        localStorage.setItem(
            "jobConnectApplications",
            JSON.stringify(applications)
        );

    } catch (error) {
        console.warn("Unable to save data:", error);
    }

}


// SHOW PAGE

function showPage(page) {

    const pages = [
        homePage,
        jobsPage,
        savedPage,
        applicationsPage,
        detailsPage,
        applyPage,
        successPage
    ];

    pages.forEach(item => {
        item.classList.add("hidden");
    });

    page.classList.remove("hidden");

    window.scrollTo(0, 0);

}


// ESCAPE TEXT

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, char => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });

}


// CREATE JOB CARD

function createJobCard(job) {

    const isSaved = savedJobIds.includes(job.id);

    return `
        <div class="job-card">

            <div class="job-icon">${job.icon}</div>

            <h3>${job.title}</h3>

            <p class="company">${job.company}</p>

            <p>📍 ${job.location}</p>

            <p>💰 ${job.salary}</p>

            <div class="job-tags">
                <span>${job.type}</span>
                <span>${job.experience}</span>
            </div>

            <div class="card-buttons">

                <button
                    class="view-btn"
                    data-id="${job.id}"
                >
                    View Details
                </button>

                <button
                    class="save-btn"
                    data-id="${job.id}"
                >
                    ${isSaved ? "🔖 Saved" : "🤍 Save"}
                </button>

            </div>

        </div>
    `;

}


// RENDER HOME

function renderHome() {

    featuredJobs.innerHTML = jobs
        .slice(0, 3)
        .map(createJobCard)
        .join("");

    document.querySelector("#totalJobs").innerText =
        jobs.length;

    document.querySelector("#savedCount").innerText =
        savedJobIds.length;

    document.querySelector("#applicationCount").innerText =
        applications.length;

}


// FILTER JOBS

function filterJobs() {

    const search = searchInput.value.toLowerCase().trim();
    const location = locationFilter.value;
    const type = typeFilter.value;
    const experience = experienceFilter.value;

    const filtered = jobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search);

        const matchesLocation =
            location === "" || job.location === location;

        const matchesType =
            type === "" || job.type === type;

        const matchesExperience =
            experience === "" || job.experience === experience;

        return (
            matchesSearch &&
            matchesLocation &&
            matchesType &&
            matchesExperience
        );

    });

    document.querySelector("#resultsCount").innerText =
        filtered.length + " jobs found";

    allJobs.innerHTML = filtered.length
        ? filtered.map(createJobCard).join("")
        : "<p>No jobs found. Try different filters.</p>";

}


// FILTER EVENTS

searchInput.addEventListener("input", filterJobs);

locationFilter.addEventListener("change", filterJobs);

typeFilter.addEventListener("change", filterJobs);

experienceFilter.addEventListener("change", filterJobs);


// RESET FILTERS

document.querySelector("#resetFilters")
    .addEventListener("click", () => {

        searchInput.value = "";
        locationFilter.value = "";
        typeFilter.value = "";
        experienceFilter.value = "";

        filterJobs();

    });


// SAVE OR UNSAVE JOB

function toggleSave(id) {

    if (savedJobIds.includes(id)) {

        savedJobIds = savedJobIds.filter(jobId => {
            return jobId !== id;
        });

    } else {

        savedJobIds.push(id);

    }

    saveData();

    renderHome();
    filterJobs();
    renderSavedJobs();

}


// RENDER SAVED JOBS

function renderSavedJobs() {

    const saved = jobs.filter(job => {
        return savedJobIds.includes(job.id);
    });

    savedJobs.innerHTML = saved.length
        ? saved.map(createJobCard).join("")
        : "<p>You have not saved any jobs yet.</p>";

}


// VIEW JOB DETAILS

function viewJob(id) {

    currentJob = jobs.find(job => job.id === id);

    if (!currentJob) return;

    document.querySelector("#detailTitle").innerText =
        currentJob.title;

    document.querySelector("#detailCompany").innerText =
        currentJob.company;

    document.querySelector("#detailLocation").innerText =
        "📍 Location: " + currentJob.location;

    document.querySelector("#detailType").innerText =
        "💼 Job Type: " + currentJob.type;

    document.querySelector("#detailExperience").innerText =
        "🎓 Experience: " + currentJob.experience;

    document.querySelector("#detailSalary").innerText =
        "💰 Salary: " + currentJob.salary;

    document.querySelector("#detailDescription").innerText =
        currentJob.description;

    document.querySelector("#detailSkills").innerText =
        currentJob.skills;

    const alreadyApplied = applications.some(app => {
        return app.jobId === currentJob.id;
    });

    const applyBtn = document.querySelector("#applyBtn");

    applyBtn.disabled = alreadyApplied;

    applyBtn.innerText = alreadyApplied
        ? "Already Applied"
        : "Apply Now";

    showPage(detailsPage);

}


// JOB CARD BUTTONS

document.addEventListener("click", event => {

    const viewBtn = event.target.closest(".view-btn");
    const saveBtn = event.target.closest(".save-btn");

    if (viewBtn) {
        viewJob(Number(viewBtn.dataset.id));
    }

    if (saveBtn) {
        toggleSave(Number(saveBtn.dataset.id));
    }

});


// APPLY BUTTON

document.querySelector("#applyBtn")
    .addEventListener("click", () => {

        if (!currentJob) return;

        const alreadyApplied = applications.some(app => {
            return app.jobId === currentJob.id;
        });

        if (alreadyApplied) return;

        document.querySelector("#applyingFor").innerText =
            "Applying for: " + currentJob.title;

        applicationForm.reset();

        showPage(applyPage);

    });


// SUBMIT APPLICATION

applicationForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!currentJob) return;

    const alreadyApplied = applications.some(app => {
        return app.jobId === currentJob.id;
    });

    if (alreadyApplied) {
        alert("You have already applied for this job.");
        return;
    }

    if (!applicationForm.reportValidity()) return;

    const fullName = document.querySelector("#fullName").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const qualification = document.querySelector("#qualification").value;
    const skills = document.querySelector("#skills").value.trim();
    const coverLetter = document.querySelector("#coverLetter").value.trim();

    if (!fullName || !skills || !coverLetter) {
        alert("Please complete all fields.");
        return;
    }

    const application = {

        id: Date.now(),

        jobId: currentJob.id,

        jobTitle: currentJob.title,

        company: currentJob.company,

        fullName: fullName,

        email: email,

        phone: phone,

        qualification: qualification,

        skills: skills,

        coverLetter: coverLetter,

        date: new Date().toLocaleDateString(),

        status: "Submitted (Demo)"

    };

    applications.push(application);

    saveData();

    applicationForm.reset();

    renderHome();

    showPage(successPage);

});


// RENDER APPLICATIONS

function renderApplications() {

    if (applications.length === 0) {

        applicationsList.innerHTML =
            "<p>You have not submitted any applications yet.</p>";

        return;
    }

    applicationsList.innerHTML = applications.map(app => {

        return `
            <div class="application-card">

                <h3>${escapeHTML(app.jobTitle)}</h3>

                <p>
                    <strong>Company:</strong>
                    ${escapeHTML(app.company)}
                </p>

                <p>
                    <strong>Applicant:</strong>
                    ${escapeHTML(app.fullName)}
                </p>

                <p>
                    <strong>Email:</strong>
                    ${escapeHTML(app.email)}
                </p>

                <p>
                    <strong>Applied On:</strong>
                    ${escapeHTML(app.date)}
                </p>

                <p class="status">
                    Status: ${escapeHTML(app.status)}
                </p>

            </div>
        `;

    }).join("");

}


// NAVIGATION

document.querySelector("#homeBtn")
    .addEventListener("click", () => {

        renderHome();
        showPage(homePage);

    });

document.querySelector("#jobsBtn")
    .addEventListener("click", () => {

        filterJobs();
        showPage(jobsPage);

    });

document.querySelector("#exploreBtn")
    .addEventListener("click", () => {

        filterJobs();
        showPage(jobsPage);

    });

document.querySelector("#savedBtn")
    .addEventListener("click", () => {

        renderSavedJobs();
        showPage(savedPage);

    });

document.querySelector("#applicationsBtn")
    .addEventListener("click", () => {

        renderApplications();
        showPage(applicationsPage);

    });

document.querySelector("#viewApplicationsBtn")
    .addEventListener("click", () => {

        renderApplications();
        showPage(applicationsPage);

    });

document.querySelector("#backBtn")
    .addEventListener("click", () => {

        filterJobs();
        showPage(jobsPage);

    });


// INITIALIZE APP

renderHome();
filterJobs();
renderSavedJobs();

showPage(homePage);