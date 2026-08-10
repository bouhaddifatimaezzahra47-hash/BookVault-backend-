const themeBtn = document.getElementById('themeBtn');
const searchInput = document.getElementById('bookSearch');
const filterSelect = document.getElementById('bookFilter');
const cards = document.querySelectorAll('.book-card');
const noResults = document.getElementById('noResults');

function applyTheme(theme) {
    document.body.classList.toggle('theme-dark', theme === 'dark');
    if (themeBtn) {
        themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    localStorage.setItem('bookvault-theme', theme);
}

const savedTheme = localStorage.getItem('bookvault-theme') || 'light';
applyTheme(savedTheme);

if (themeBtn) {
    themeBtn.addEventListener('click', function () {
        const nextTheme = document.body.classList.contains('theme-dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
    });
}

function filterBooks() {
    const searchValue = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const range = filterSelect ? filterSelect.value : 'all';
    let visibleCount = 0;

    cards.forEach(function (card) {
        const title = (card.dataset.title || '').toLowerCase();
        const firstLetter = (card.dataset.letter || '').toLowerCase();
        let matchesSearch = title.includes(searchValue);

        let matchesRange = true;
        if (range === 'a-f') {
            matchesRange = /^[a-f]/.test(firstLetter);
        } else if (range === 'g-m') {
            matchesRange = /^[g-m]/.test(firstLetter);
        } else if (range === 'n-z') {
            matchesRange = /^[n-z]/.test(firstLetter);
        }

        const shouldShow = matchesSearch && matchesRange;
        card.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) visibleCount++;
    });

    if (noResults) {
        noResults.hidden = visibleCount !== 0;
    }
}

if (searchInput) {
    searchInput.addEventListener('input', filterBooks);
}

if (filterSelect) {
    filterSelect.addEventListener('change', filterBooks);
}
