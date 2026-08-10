const themeBtn = document.getElementById("themeBtn");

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

initTheme();