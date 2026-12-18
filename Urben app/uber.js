// SELECT ELEMENTS

const pickup = document.querySelector("#pickup");
const drop = document.querySelector("#drop");

const findRide = document.querySelector("#findRide");
const rideOptions = document.querySelector("#rideOptions");

const autoPrice = document.querySelector("#autoPrice");
const goPrice = document.querySelector("#goPrice");
const premierPrice = document.querySelector("#premierPrice");

const distanceText = document.querySelector("#distance");

const bookRide = document.querySelector("#bookRide");
const confirmation = document.querySelector("#confirmation");

const bookingDetails = document.querySelector("#bookingDetails");
const cancelRide = document.querySelector("#cancelRide");

const message = document.querySelector("#message");
const resetMap = document.querySelector("#resetMap");


// DEMO LOCATIONS IN MUMBAI

const locations = {
    andheri: {
        name: "Andheri",
        lat: 19.1197,
        lng: 72.8468
    },

    bandra: {
        name: "Bandra",
        lat: 19.0596,
        lng: 72.8295
    },

    dadar: {
        name: "Dadar",
        lat: 19.0178,
        lng: 72.8478
    },

    cst: {
        name: "CSMT",
        lat: 18.9402,
        lng: 72.8356
    },

    juhu: {
        name: "Juhu",
        lat: 19.0988,
        lng: 72.8260
    },

    airport: {
        name: "Mumbai Airport",
        lat: 19.0896,
        lng: 72.8656
    }
};


// INITIALIZE MAP

const map = L.map("map").setView(
    [19.0760, 72.8777],
    12
);

// OPENSTREETMAP TILES

L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
).addTo(map);


// VARIABLES

let pickupMarker = null;
let dropMarker = null;
let routeLine = null;

let pickupPoint = null;
let dropPoint = null;

let selectedRide = "";
let distance = 0;
let prices = {};

let isBooked = false;


// SHOW MESSAGE

function showMessage(text) {
    message.innerText = text;
}


// CLEAR MAP MARKERS

function clearMarkers() {

    if (pickupMarker) {
        map.removeLayer(pickupMarker);
    }

    if (dropMarker) {
        map.removeLayer(dropMarker);
    }

    if (routeLine) {
        map.removeLayer(routeLine);
    }

    pickupMarker = null;
    dropMarker = null;
    routeLine = null;
}


// CLEAR OLD ESTIMATE

function clearEstimate() {

    rideOptions.classList.add("hidden");

    selectedRide = "";
    prices = {};
    distance = 0;

    document.querySelectorAll(".ride-card").forEach(card => {
        card.classList.remove("selected");
    });
}


// DISTANCE CALCULATION

function calculateDistance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return R * c;
}


// UPDATE MAP

function updateMap() {

    clearMarkers();

    if (pickup.value && locations[pickup.value]) {

        const start = locations[pickup.value];

        pickupPoint = [start.lat, start.lng];

        pickupMarker = L.marker(pickupPoint)
            .addTo(map)
            .bindPopup("Pickup: " + start.name);

    } else {
        pickupPoint = null;
    }

    if (drop.value && locations[drop.value]) {

        const end = locations[drop.value];

        dropPoint = [end.lat, end.lng];

        dropMarker = L.marker(dropPoint)
            .addTo(map)
            .bindPopup("Destination: " + end.name);

    } else {
        dropPoint = null;
    }

    // DRAW STRAIGHT-LINE CONNECTION

    if (pickupPoint && dropPoint) {

        routeLine = L.polyline(
            [pickupPoint, dropPoint],
            {
                color: "black",
                weight: 5,
                opacity: 0.8,
                dashArray: "10, 8"
            }
        ).addTo(map);

        map.fitBounds(routeLine.getBounds(), {
            padding: [45, 45]
        });

    } else if (pickupPoint || dropPoint) {

        map.setView(pickupPoint || dropPoint, 13);

    }

    clearEstimate();
}


// FIND RIDE

findRide.addEventListener("click", () => {

    showMessage("");

    if (isBooked) {
        showMessage("Cancel your existing ride first.");
        return;
    }

    if (!pickup.value || !drop.value) {
        showMessage("Please select pickup and destination.");
        return;
    }

    if (pickup.value === drop.value) {
        showMessage("Pickup and destination must be different.");
        return;
    }

    const start = locations[pickup.value];
    const end = locations[drop.value];

    distance = calculateDistance(
        start.lat,
        start.lng,
        end.lat,
        end.lng
    );

    // DEMO FARE FORMULAS, NOT REAL UBER PRICES

    prices.auto = Math.round(30 + distance * 14);
    prices.go = Math.round(50 + distance * 18);
    prices.premier = Math.round(90 + distance * 25);

    autoPrice.innerText = "₹" + prices.auto;
    goPrice.innerText = "₹" + prices.go;
    premierPrice.innerText = "₹" + prices.premier;

    distanceText.innerText =
        "Straight-line distance: " +
        distance.toFixed(2) +
        " km";

    rideOptions.classList.remove("hidden");

    selectedRide = "go";

    selectRide("go");

    updateMap();
    // updateMap clears estimates, so show them again.
    rideOptions.classList.remove("hidden");
    selectRide("go");
});


// SELECT RIDE

function selectRide(ride) {

    selectedRide = ride;

    document.querySelectorAll(".ride-card").forEach(card => {

        card.classList.remove("selected");

        if (card.dataset.ride === ride) {
            card.classList.add("selected");
        }

    });
}

document.querySelectorAll(".ride-card").forEach(card => {

    card.addEventListener("click", () => {

        selectRide(card.dataset.ride);

    });

});


// CONFIRM BOOKING

bookRide.addEventListener("click", () => {

    if (isBooked) {
        showMessage("You already have a booked ride.");
        return;
    }

    if (!selectedRide || !prices[selectedRide]) {
        showMessage("Please select a ride first.");
        return;
    }

    const rideNames = {
        auto: "Auto",
        go: "Uber Go",
        premier: "Premier"
    };

    const start = locations[pickup.value];
    const end = locations[drop.value];

    if (!start || !end) {
        showMessage("Please select valid locations.");
        return;
    }

    bookingDetails.innerHTML = `
        <strong>Ride:</strong> ${rideNames[selectedRide]}<br>
        <strong>Pickup:</strong> ${start.name}<br>
        <strong>Destination:</strong> ${end.name}<br>
        <strong>Estimated Price:</strong> ₹${prices[selectedRide]}<br>
        <strong>Status:</strong> Confirmed (Demo)
    `;

    isBooked = true;

    confirmation.classList.remove("hidden");
    rideOptions.classList.add("hidden");

    pickup.disabled = true;
    drop.disabled = true;

    showMessage("");
});


// CANCEL BOOKING

cancelRide.addEventListener("click", () => {

    isBooked = false;

    confirmation.classList.add("hidden");

    pickup.disabled = false;
    drop.disabled = false;

    clearEstimate();

    showMessage("Your demo ride has been cancelled.");

});


// LOCATION CHANGE

pickup.addEventListener("change", () => {

    if (isBooked) return;

    updateMap();

});

drop.addEventListener("change", () => {

    if (isBooked) return;

    updateMap();

});


// CLICK MAP TO SET LOCATIONS

map.on("click", (e) => {

    if (isBooked) {
        showMessage("Cancel the booked ride to change locations.");
        return;
    }

    // Find nearest predefined demo location

    let nearest = "";
    let smallestDistance = Infinity;

    Object.keys(locations).forEach(key => {

        const place = locations[key];

        const d = calculateDistance(
            e.latlng.lat,
            e.latlng.lng,
            place.lat,
            place.lng
        );

        if (d < smallestDistance) {
            smallestDistance = d;
            nearest = key;
        }

    });

    if (!nearest) return;

    if (!pickup.value) {

        pickup.value = nearest;

        showMessage(
            "Pickup selected: " + locations[nearest].name
        );

    } else {

        drop.value = nearest;

        showMessage(
            "Destination selected: " + locations[nearest].name
        );

    }

    updateMap();

});


// RESET MAP

resetMap.addEventListener("click", () => {

    isBooked = false;

    pickup.disabled = false;
    drop.disabled = false;

    pickup.value = "";
    drop.value = "";

    pickupPoint = null;
    dropPoint = null;

    clearMarkers();
    clearEstimate();

    confirmation.classList.add("hidden");

    map.setView([19.0760, 72.8777], 12);

    showMessage("Map reset successfully.");

});


// INITIAL PAGE

clearEstimate();