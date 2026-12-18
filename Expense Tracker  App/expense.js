// SELECT ELEMENTS

const form = document.querySelector("#transactionForm");

const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");

const balanceText = document.querySelector("#balance");
const incomeText = document.querySelector("#totalIncome");
const expenseText = document.querySelector("#totalExpense");

const transactionList = document.querySelector("#transactionList");
const filterInput = document.querySelector("#filter");

const pieChart = document.querySelector("#pieChart");
const chartLegend = document.querySelector("#chartLegend");

const incomeBar = document.querySelector("#incomeBar");
const expenseBar = document.querySelector("#expenseBar");

const incomeBarValue = document.querySelector("#incomeBarValue");
const expenseBarValue = document.querySelector("#expenseBarValue");

const message = document.querySelector("#message");


// CATEGORIES

const categories = {
    income: [
        "Salary",
        "Freelancing",
        "Business",
        "Gift",
        "Other Income"
    ],

    expense: [
        "Food",
        "Shopping",
        "Transport",
        "Bills",
        "Education",
        "Entertainment",
        "Health",
        "Other Expense"
    ]
};


// CHART COLORS

const colors = {
    Food: "#f97316",
    Shopping: "#ec4899",
    Transport: "#3b82f6",
    Bills: "#8b5cf6",
    Education: "#14b8a6",
    Entertainment: "#eab308",
    Health: "#ef4444",
    "Other Expense": "#64748b"
};


// LOAD TRANSACTIONS

function loadTransactions() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("moneyTrackTransactions")
        );

        if (!Array.isArray(saved)) {
            return [];
        }

        return saved.filter(item => {

            return item &&
                typeof item.id === "number" &&
                typeof item.title === "string" &&
                typeof item.amount === "number" &&
                Number.isFinite(item.amount) &&
                item.amount > 0 &&
                (item.type === "income" ||
                 item.type === "expense") &&
                typeof item.category === "string" &&
                typeof item.date === "string";

        });

    } catch (error) {

        return [];

    }

}

let transactions = loadTransactions();


// SAVE TRANSACTIONS

function saveTransactions() {

    try {

        localStorage.setItem(
            "moneyTrackTransactions",
            JSON.stringify(transactions)
        );

    } catch (error) {

        message.innerText =
            "Unable to save data. Browser storage may be full.";

    }

}


// FORMAT CURRENCY

function formatMoney(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);

}


// UPDATE CATEGORIES

function updateCategories() {

    const selectedType = typeInput.value;

    categoryInput.innerHTML = "";

    categories[selectedType].forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.innerText = category;

        categoryInput.appendChild(option);

    });

}

typeInput.addEventListener("change", updateCategories);


// SET TODAY'S DATE

function setToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;

}


// ADD TRANSACTION

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const title = titleInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;

    if (
        !title ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > 100000000 ||
        !categories[type] ||
        !categories[type].includes(category) ||
        !date
    ) {

        message.innerText =
            "Please enter valid transaction details.";

        return;

    }

    const transaction = {

        id: Date.now(),

        title: title,

        amount: Math.round(amount * 100) / 100,

        type: type,

        category: category,

        date: date

    };

    transactions.unshift(transaction);

    saveTransactions();

    form.reset();

    updateCategories();

    setToday();

    message.innerText = "✅ Transaction added successfully!";

    renderApp();

});


// CALCULATE TOTALS

function calculateTotals() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });

    const balance = totalIncome - totalExpense;

    balanceText.innerText = formatMoney(balance);

    incomeText.innerText = formatMoney(totalIncome);

    expenseText.innerText = formatMoney(totalExpense);

}


// ESCAPE TEXT FOR HTML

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


// DISPLAY TRANSACTIONS

function renderTransactions() {

    const filter = filterInput.value;

    const filtered = transactions.filter(transaction => {

        return filter === "all" ||
            transaction.type === filter;

    });

    if (filtered.length === 0) {

        transactionList.innerHTML = `
            <tr>
                <td colspan="6">
                    No transactions found.
                </td>
            </tr>
        `;

        return;

    }

    transactionList.innerHTML = filtered.map(transaction => {

        const isIncome = transaction.type === "income";

        return `
            <tr>

                <td>${escapeHTML(transaction.title)}</td>

                <td>${escapeHTML(transaction.category)}</td>

                <td>
                    ${isIncome ? "Income" : "Expense"}
                </td>

                <td class="${isIncome
                    ? "income-text"
                    : "expense-text"}">
                    ${isIncome ? "+" : "-"}
                    ${formatMoney(transaction.amount)}
                </td>

                <td>${escapeHTML(transaction.date)}</td>

                <td>
                    <button
                        class="delete-btn"
                        data-id="${transaction.id}"
                    >
                        Delete
                    </button>
                </td>

            </tr>
        `;

    }).join("");

}


// DELETE TRANSACTION

transactionList.addEventListener("click", event => {

    const button = event.target.closest(".delete-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    transactions = transactions.filter(transaction => {
        return transaction.id !== id;
    });

    saveTransactions();

    message.innerText = "Transaction deleted.";

    renderApp();

});


// FILTER TRANSACTIONS

filterInput.addEventListener("change", renderTransactions);


// UPDATE EXPENSE PIE CHART

function updatePieChart() {

    const expenseTransactions = transactions.filter(item => {
        return item.type === "expense";
    });

    const categoryTotals = {};

    expenseTransactions.forEach(item => {

        if (!categoryTotals[item.category]) {
            categoryTotals[item.category] = 0;
        }

        categoryTotals[item.category] += item.amount;

    });

    const total = Object.values(categoryTotals).reduce(
        (sum, amount) => sum + amount,
        0
    );

    if (total === 0) {

        pieChart.style.background = "#e5e7eb";

        pieChart.setAttribute(
            "aria-label",
            "No expense data"
        );

        chartLegend.innerHTML = "<p>No expenses yet.</p>";

        return;

    }

    let start = 0;

    const gradientParts = [];

    chartLegend.innerHTML = "";

    Object.keys(categoryTotals).forEach(category => {

        const amount = categoryTotals[category];

        const percentage = amount / total * 100;

        const end = start + percentage;

        const color = colors[category] || "#64748b";

        gradientParts.push(
            `${color} ${start}% ${end}%`
        );

        // CREATE LEGEND

        const item = document.createElement("div");
        item.className = "legend-item";

        const dot = document.createElement("span");
        dot.className = "legend-color";
        dot.style.background = color;

        const label = document.createElement("span");

        label.innerText =
            `${category}: ${formatMoney(amount)} ` +
            `(${percentage.toFixed(1)}%)`;

        item.appendChild(dot);
        item.appendChild(label);

        chartLegend.appendChild(item);

        start = end;

    });

    pieChart.style.background =
        `conic-gradient(${gradientParts.join(", ")})`;

    pieChart.setAttribute(
        "role",
        "img"
    );

    pieChart.setAttribute(
        "aria-label",
        "Expense breakdown by category"
    );

}


// UPDATE MONTHLY BAR CHART

function updateBarChart() {

    const now = new Date();

    const currentMonth = now.getMonth();

    const currentYear = now.getFullYear();

    let monthlyIncome = 0;
    let monthlyExpense = 0;

    transactions.forEach(transaction => {

        const parts = transaction.date.split("-");

        const year = Number(parts[0]);
        const month = Number(parts[1]) - 1;

        if (
            year === currentYear &&
            month === currentMonth
        ) {

            if (transaction.type === "income") {

                monthlyIncome += transaction.amount;

            } else {

                monthlyExpense += transaction.amount;

            }

        }

    });

    const maximum = Math.max(
        monthlyIncome,
        monthlyExpense,
        1
    );

    // Maximum bar height: 210px

    const incomeHeight =
        monthlyIncome / maximum * 210;

    const expenseHeight =
        monthlyExpense / maximum * 210;

    incomeBar.style.height = incomeHeight + "px";

    expenseBar.style.height = expenseHeight + "px";

    incomeBarValue.innerText = formatMoney(monthlyIncome);

    expenseBarValue.innerText = formatMoney(monthlyExpense);

}


// RENDER COMPLETE APP

function renderApp() {

    calculateTotals();

    renderTransactions();

    updatePieChart();

    updateBarChart();

}


// START APP

updateCategories();

setToday();

renderApp();