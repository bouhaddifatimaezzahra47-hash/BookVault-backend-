const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const themeBtn = document.getElementById("themeBtn");
const exploreBtn = document.getElementById("exploreBtn");
const searchInput = document.getElementById("bookSearch");
const bookCards = document.querySelectorAll(".book-card");
const noResults = document.getElementById("noResults");

function applyTheme(theme) {
    document.body.classList.toggle("theme-dark", theme === "dark");
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("bookvault-theme", theme);
}

function initTheme() {
    const savedTheme = localStorage.getItem("bookvault-theme") || "light";
    applyTheme(savedTheme);
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        document.getElementById("books").scrollIntoView({ behavior: "smooth" });
    });
}

if (searchInput && noResults) {
    searchInput.addEventListener("input", function () {
        const searchValue = searchInput.value.trim().toLowerCase();
        let foundBooks = 0;

        bookCards.forEach(function (card) {
            const title = card.getAttribute("data-title") || "";
            if (title.includes(searchValue)) {
                card.style.display = "block";
                foundBooks++;
            } else {
                card.style.display = "none";
            }
        });

        noResults.style.display = foundBooks === 0 && searchValue !== "" ? "block" : "none";
    });
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        const nextTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
        applyTheme(nextTheme);
    });
}

const navLinksItems = document.querySelectorAll(".nav-links a");
navLinksItems.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navLinks) {
            navLinks.classList.remove("active");
        }
    });
});

initTheme();
