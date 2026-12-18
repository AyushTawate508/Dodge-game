// SELECT ELEMENTS

const searchInput = document.querySelector("#searchInput");
const cityFilter = document.querySelector("#cityFilter");
const priceFilter = document.querySelector("#priceFilter");
const ratingFilter = document.querySelector("#ratingFilter");

const hotelContainer = document.querySelector("#hotelContainer");
const bookingsContainer = document.querySelector("#bookingsContainer");

const homeSection = document.querySelector("#homeSection");
const hotelSection = document.querySelector("#hotelSection");
const detailsSection = document.querySelector("#detailsSection");
const bookingSection = document.querySelector("#bookingSection");
const myBookingsSection = document.querySelector("#myBookingsSection");
const successSection = document.querySelector("#successSection");

const bookingForm = document.querySelector("#bookingForm");

const checkIn = document.querySelector("#checkIn");
const checkOut = document.querySelector("#checkOut");
const guestsInput = document.querySelector("#guests");

const nightCount = document.querySelector("#nightCount");
const totalPrice = document.querySelector("#totalPrice");
const formMessage = document.querySelector("#formMessage");


// SAMPLE HOTEL DATA

const hotels = [
    {
        id: 1,
        name: "Grand Palace Hotel",
        city: "Mumbai",
        price: 4500,
        rating: 4.8,
        icon: "🏨",
        color: "blue",
        description: "A comfortable hotel with modern rooms and excellent facilities.",
        amenities: "Free Wi-Fi, Swimming Pool, Restaurant, Parking"
    },
    {
        id: 2,
        name: "Sunset Beach Resort",
        city: "Goa",
        price: 5500,
        rating: 4.9,
        icon: "🏖️",
        color: "orange",
        description: "A beautiful beachside resort for a relaxing holiday.",
        amenities: "Beach Access, Pool, Restaurant, Free Wi-Fi"
    },
    {
        id: 3,
        name: "Green Valley Stay",
        city: "Pune",
        price: 2200,
        rating: 4.3,
        icon: "🌴",
        color: "green",
        description: "An affordable hotel with peaceful surroundings.",
        amenities: "Wi-Fi, Parking, Breakfast"
    },
    {
        id: 4,
        name: "Royal Comfort Suites",
        city: "Delhi",
        price: 3500,
        rating: 4.5,
        icon: "🏰",
        color: "purple",
        description: "Spacious rooms suitable for business trips and family stays.",
        amenities: "Wi-Fi, Gym, Restaurant, Room Service"
    },
    {
        id: 5,
        name: "City Central Hotel",
        city: "Bangalore",
        price: 2800,
        rating: 4.2,
        icon: "🏙️",
        color: "pink",
        description: "Modern accommodation close to the city center.",
        amenities: "Wi-Fi, Parking, Restaurant"
    },
    {
        id: 6,
        name: "Ocean Breeze Hotel",
        city: "Mumbai",
        price: 1800,
        rating: 4.1,
        icon: "🌊",
        color: "blue",
        description: "A budget-friendly hotel offering comfortable accommodation.",
        amenities: "Wi-Fi, Breakfast, Air Conditioning"
    }
];


// LOAD BOOKINGS

function loadBookings() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("stayEaseBookings")
        );

        if (!Array.isArray(saved)) return [];

        return saved.filter(booking => {
            return booking &&
                typeof booking === "object" &&
                typeof booking.id === "number" &&
                typeof booking.hotelId === "number";
        });

    } catch (error) {

        return [];

    }
}

let bookings = loadBookings();

let selectedHotel = null;


// SAVE BOOKINGS

function saveBookings() {

    try {

        localStorage.setItem(
            "stayEaseBookings",
            JSON.stringify(bookings)
        );

        return true;

    } catch (error) {

        return false;

    }
}


// FORMAT PRICE

function formatPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}


// ESCAPE TEXT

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


// SHOW PAGE

function showPage(page) {

    const sections = [
        homeSection,
        hotelSection,
        detailsSection,
        bookingSection,
        myBookingsSection,
        successSection
    ];

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    page.classList.remove("hidden");

    window.scrollTo(0, 0);
}


// HOTEL CARD

function createHotelCard(hotel) {

    return `
        <div class="hotel-card">

            <div class="hotel-image ${hotel.color}">
                ${hotel.icon}
            </div>

            <div class="hotel-info">

                <h3>${hotel.name}</h3>

                <p>📍 ${hotel.city}</p>

                <p class="rating">
                    ⭐ ${hotel.rating}
                </p>

                <p class="price">
                    ${formatPrice(hotel.price)}
                    <small>/ night</small>
                </p>

                <button
                    class="view-hotel"
                    data-id="${hotel.id}"
                >
                    View Details
                </button>

            </div>

        </div>
    `;
}


// DISPLAY HOTELS

function renderHotels() {

    const search = searchInput.value.toLowerCase().trim();

    const city = cityFilter.value;

    const price = Number(priceFilter.value);

    const rating = Number(ratingFilter.value);

    const filtered = hotels.filter(hotel => {

        const matchesSearch =
            hotel.name.toLowerCase().includes(search) ||
            hotel.city.toLowerCase().includes(search);

        const matchesCity =
            city === "" || hotel.city === city;

        const matchesPrice =
            price === 0 || hotel.price <= price;

        const matchesRating =
            rating === 0 || hotel.rating >= rating;

        return matchesSearch &&
            matchesCity &&
            matchesPrice &&
            matchesRating;

    });

    document.querySelector("#resultCount").innerText =
        filtered.length + " hotels found";

    hotelContainer.innerHTML = filtered.length
        ? filtered.map(createHotelCard).join("")
        : "<p>No hotels found. Try different filters.</p>";

}


// FILTER EVENTS

searchInput.addEventListener("input", renderHotels);

cityFilter.addEventListener("change", renderHotels);

priceFilter.addEventListener("change", renderHotels);

ratingFilter.addEventListener("change", renderHotels);


// RESET FILTERS

document.querySelector("#resetBtn")
    .addEventListener("click", () => {

        searchInput.value = "";
        cityFilter.value = "";
        priceFilter.value = "";
        ratingFilter.value = "";

        renderHotels();

    });


// VIEW HOTEL DETAILS

function viewHotel(id) {

    selectedHotel = hotels.find(hotel => hotel.id === id);

    if (!selectedHotel) return;

    document.querySelector("#hotelName").innerText =
        selectedHotel.name;

    document.querySelector("#hotelCity").innerText =
        "📍 " + selectedHotel.city;

    document.querySelector("#hotelRating").innerText =
        "⭐ Rating: " + selectedHotel.rating;

    document.querySelector("#hotelDescription").innerText =
        selectedHotel.description;

    document.querySelector("#hotelAmenities").innerText =
        selectedHotel.amenities;

    document.querySelector("#hotelPrice").innerText =
        formatPrice(selectedHotel.price) + " / night";

    const banner = document.querySelector("#detailBanner");

    banner.className =
        "detail-banner " + selectedHotel.color;

    banner.innerText = selectedHotel.icon;

    showPage(detailsSection);

}


// HOTEL BUTTON EVENT

hotelContainer.addEventListener("click", event => {

    const button = event.target.closest(".view-hotel");

    if (!button) return;

    viewHotel(Number(button.dataset.id));

});


// LOCAL DATE HELPER

function localDateString(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// ADD DAYS TO A DATE

function addDays(dateString, days) {

    const parts = dateString.split("-").map(Number);

    const date = new Date(
        parts[0],
        parts[1] - 1,
        parts[2]
    );

    date.setDate(date.getDate() + days);

    return localDateString(date);
}


// SET BOOKING DATES

function setBookingDates() {

    const today = localDateString(new Date());

    checkIn.min = today;
    checkIn.value = today;

    checkOut.min = addDays(today, 1);
    checkOut.value = addDays(today, 1);

}


// OPEN BOOKING FORM

document.querySelector("#bookNowBtn")
    .addEventListener("click", () => {

        if (!selectedHotel) return;

        bookingForm.reset();

        setBookingDates();

        document.querySelector("#selectedHotel").innerText =
            selectedHotel.name +
            " | " +
            formatPrice(selectedHotel.price) +
            " per night";

        formMessage.innerText = "";

        calculateTotal();

        showPage(bookingSection);

    });


// CALCULATE NIGHTS

function getNights() {

    if (!checkIn.value || !checkOut.value) {
        return 0;
    }

    const start = Date.parse(checkIn.value + "T00:00:00Z");

    const end = Date.parse(checkOut.value + "T00:00:00Z");

    if (!Number.isFinite(start) || !Number.isFinite(end)) {
        return 0;
    }

    const nights = Math.round(
        (end - start) / 86400000
    );

    return nights > 0 ? nights : 0;

}


// CALCULATE TOTAL PRICE

function calculateTotal() {

    if (!selectedHotel) return 0;

    const nights = getNights();

    const total = nights * selectedHotel.price;

    nightCount.innerText = "Nights: " + nights;

    totalPrice.innerText =
        "Total: " + formatPrice(total);

    return total;

}


// DATE CHANGE EVENTS

checkIn.addEventListener("change", () => {

    if (checkIn.value) {

        checkOut.min = addDays(checkIn.value, 1);

        if (
            !checkOut.value ||
            checkOut.value <= checkIn.value
        ) {
            checkOut.value = addDays(checkIn.value, 1);
        }

    }

    calculateTotal();

});

checkOut.addEventListener("change", calculateTotal);


// SUBMIT BOOKING

bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!selectedHotel) return;

    if (!bookingForm.reportValidity()) return;

    const name = document.querySelector("#guestName").value.trim();

    const email = document.querySelector("#guestEmail").value.trim();

    const phone = document.querySelector("#guestPhone").value.trim();

    const guests = Number(guestsInput.value);

    const nights = getNights();

    const today = localDateString(new Date());

    if (!name || !email || !/^[0-9]{10}$/.test(phone)) {

        formMessage.innerText =
            "Please enter valid guest details.";

        return;

    }

    if (
        checkIn.value < today ||
        nights < 1 ||
        nights > 365
    ) {

        formMessage.innerText =
            "Please select valid booking dates (1 to 365 nights).";

        return;

    }

    if (guests < 1 || guests > 4) {

        formMessage.innerText =
            "Please select a valid number of guests.";

        return;

    }

    const booking = {

        id: Date.now(),

        hotelId: selectedHotel.id,

        hotelName: selectedHotel.name,

        city: selectedHotel.city,

        name: name,

        email: email,

        phone: phone,

        checkIn: checkIn.value,

        checkOut: checkOut.value,

        guests: guests,

        nights: nights,

        total: calculateTotal(),

        status: "Confirmed (Demo)"

    };

    bookings.unshift(booking);

    if (!saveBookings()) {

        bookings.shift();

        formMessage.innerText =
            "Unable to save booking. Check browser storage.";

        return;

    }

    bookingForm.reset();

    showPage(successSection);

});


// DISPLAY BOOKINGS

function renderBookings() {

    if (bookings.length === 0) {

        bookingsContainer.innerHTML =
            "<p>You have no bookings yet.</p>";

        return;

    }

    bookingsContainer.innerHTML = bookings.map(booking => {

        const cancelled = booking.status === "Cancelled";

        return `
            <div class="booking-card">

                <h3>${escapeHTML(booking.hotelName)}</h3>

                <p>
                    <strong>Location:</strong>
                    ${escapeHTML(booking.city)}
                </p>

                <p>
                    <strong>Guest:</strong>
                    ${escapeHTML(booking.name)}
                </p>

                <p>
                    <strong>Check-in:</strong>
                    ${escapeHTML(booking.checkIn)}
                </p>

                <p>
                    <strong>Check-out:</strong>
                    ${escapeHTML(booking.checkOut)}
                </p>

                <p>
                    <strong>Guests:</strong>
                    ${escapeHTML(booking.guests)}
                </p>

                <p>
                    <strong>Nights:</strong>
                    ${escapeHTML(booking.nights)}
                </p>

                <p>
                    <strong>Total:</strong>
                    ${formatPrice(booking.total)}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${escapeHTML(booking.status)}
                </p>

                ${cancelled ? "" : `
                    <button
                        class="cancel-btn"
                        data-id="${booking.id}"
                    >
                        Cancel Booking
                    </button>
                `}

            </div>
        `;

    }).join("");

}


// CANCEL BOOKING

bookingsContainer.addEventListener("click", event => {

    const button = event.target.closest(".cancel-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const booking = bookings.find(item => item.id === id);

    if (!booking || booking.status === "Cancelled") return;

    booking.status = "Cancelled";

    if (!saveBookings()) {

        booking.status = "Confirmed (Demo)";

        alert("Could not save cancellation.");

        return;

    }

    renderBookings();

});


// NAVIGATION

document.querySelector("#homeBtn")
    .addEventListener("click", () => {

        showPage(homeSection);

    });

document.querySelector("#hotelsBtn")
    .addEventListener("click", () => {

        renderHotels();
        showPage(hotelSection);

    });

document.querySelector("#exploreBtn")
    .addEventListener("click", () => {

        renderHotels();
        showPage(hotelSection);

    });

document.querySelector("#bookingsBtn")
    .addEventListener("click", () => {

        renderBookings();
        showPage(myBookingsSection);

    });

document.querySelector("#viewBookingsBtn")
    .addEventListener("click", () => {

        renderBookings();
        showPage(myBookingsSection);

    });

document.querySelector("#backBtn")
    .addEventListener("click", () => {

        renderHotels();
        showPage(hotelSection);

    });


// START APPLICATION

renderHotels();

setBookingDates();

showPage(homeSection);