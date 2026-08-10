const themeBtn = document.getElementById("themeBtn");
const inputs = document.querySelectorAll("input");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("theme-dark", isDark);
    document.documentElement.classList.toggle("theme-dark", isDark);
    if (themeBtn) {
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    }
    localStorage.setItem("bookvault-theme", theme);
}

function initTheme() {
    const savedTheme = localStorage.getItem("bookvault-theme") || "light";
    applyTheme(savedTheme);
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        const nextTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
        applyTheme(nextTheme);
    });
}

inputs.forEach(input => {
    input.addEventListener("focus", () => {
        input.parentElement.classList.add("active");
    });

    input.addEventListener("blur", () => {
        if (input.value === "") {
            input.parentElement.classList.remove("active");
        }
    });
});

initTheme();