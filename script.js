/* =====================================
LUXEDRIVE MOTORS
JAVASCRIPT FUNCTIONALITY
===================================== */

/* MOBILE NAVIGATION */

function toggleMenu() {
const navLinks = document.getElementById("navLinks");

navLinks.classList.toggle("show");

}

/* MOBILE DROPDOWN MENUS */

document.querySelectorAll(".dropdown > a").forEach(link => {

link.addEventListener("click", function(event) {

    if (window.innerWidth <= 768) {

        const dropdown = this.parentElement;

        if (!dropdown.classList.contains("open")) {

            event.preventDefault();

            dropdown.classList.add("open");

        }

    }

});

});

/* =====================================
CAR SEARCH FUNCTION
===================================== */

function searchCars() {

const searchInput = document.getElementById("carSearch")
    .value.toLowerCase().trim();

const selectedMake = document.getElementById("carMake")
    .value.toLowerCase();

const selectedPrice = document.getElementById("carPrice")
    .value;

const carCards = document.querySelectorAll(".car-card");

let foundCars = 0;

carCards.forEach(card => {

    const carName = card.querySelector("h3")
        .textContent.toLowerCase();

    const carMake = card.dataset.make || "";

    const carPrice = Number(card.dataset.price);

    let matchesSearch =
        carName.includes(searchInput);

    let matchesMake =
        selectedMake === "" ||
        carMake.toLowerCase() === selectedMake;

    let matchesPrice = true;

    if (selectedPrice !== "") {

        if (!card.dataset.price) {

            matchesPrice = false;

        } else if (selectedPrice === "Below ₦20 Million") {

            matchesPrice = carPrice < 20000000;

        } else if (selectedPrice === "₦20M - ₦50M") {

            matchesPrice =
                carPrice >= 20000000 &&
                carPrice <= 50000000;

        } else if (selectedPrice === "₦50M - ₦100M") {

            matchesPrice =
                carPrice > 50000000 &&
                carPrice <= 100000000;

        } else if (selectedPrice === "Above ₦100 Million") {

            matchesPrice = carPrice > 100000000;

        }

    }

    if (matchesSearch && matchesMake && matchesPrice) {

        card.style.display = "block";

        foundCars++;

    } else {

        card.style.display = "none";

    }

});


let message = document.getElementById("searchMessage");

if (!message) {

    message = document.createElement("p");

    message.id = "searchMessage";

    message.style.textAlign = "center";

    message.style.marginTop = "20px";

    message.style.color = "#d4a017";

    document.querySelector(".car-container")
        .after(message);

}

message.textContent = foundCars === 0
    ? "No matching vehicles found. Please try another search."
    : foundCars + " vehicle(s) found.";

}

/* =====================================
NEWSLETTER SUBSCRIPTION
===================================== */

function subscribe(event) {

event.preventDefault();

alert("Thank you for subscribing to LUXEDRIVE MOTORS!");

event.target.reset();

}

// FAQ ACCORDION

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const faqItem = question.parentElement;
        const faqAnswer = faqItem.querySelector(".faq-answer");
        const icon = question.querySelector("span");

        faqItem.classList.toggle("active");

        if (faqItem.classList.contains("active")) {
            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            icon.textContent = "−";
        } else {
            faqAnswer.style.maxHeight = null;
            icon.textContent = "+";
        }

    });

});