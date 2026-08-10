
/* ================= THEME ================= */

const themeBtn =
    document.getElementById("themeBtn");


function applyTheme(theme) {

    document.body.classList.toggle(
        "theme-dark",
        theme === "dark"
    );


    if (themeBtn) {

        themeBtn.textContent =
            theme === "dark"
                ? "☀️"
                : "🌙";

    }


    localStorage.setItem(
        "bookvault-theme",
        theme
    );
}


function initTheme() {

    const savedTheme =
        localStorage.getItem(
            "bookvault-theme"
        ) || "light";


    applyTheme(savedTheme);
}


if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        function () {

            const nextTheme =
                document.body.classList.contains(
                    "theme-dark"
                )
                    ? "light"
                    : "dark";


            applyTheme(nextTheme);

        }
    );

}


/* ================= MOBILE MENU ================= */

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");


if (menuBtn && navLinks) {

    menuBtn.addEventListener(
        "click",
        function () {

            navLinks.classList.toggle(
                "active"
            );

        }
    );

}


const navLinksItems =
    document.querySelectorAll(
        ".nav-links a"
    );


navLinksItems.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.classList.remove(
                    "active"
                );

            }
        );

    }
);


/* ================= SEARCH ================= */

const searchInput =
    document.getElementById(
        "bookSearch"
    );


const searchResults =
    document.getElementById(
        "searchResults"
    );


const noResults =
    document.getElementById(
        "noResults"
    );


const searchMessage =
    document.getElementById(
        "searchMessage"
    );


const clearSearch =
    document.getElementById(
        "clearSearch"
    );


const searchCards =
    document.querySelectorAll(
        ".search-book-card"
    );


if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            const searchValue =
                searchInput.value
                    .trim()
                    .toLowerCase();


            let foundBooks = 0;


            /*
                Nothing typed:
                hide all books and
                show the initial message.
            */

            if (searchValue === "") {

                searchCards.forEach(
                    function (card) {

                        card.style.display =
                            "none";

                    }
                );


                if (searchMessage) {

                    searchMessage.style.display =
                        "block";

                }


                if (noResults) {

                    noResults.style.display =
                        "none";

                }


                if (clearSearch) {

                    clearSearch.style.display =
                        "none";

                }


                return;
            }


            /*
                Something was typed:
                hide the initial message.
            */

            if (searchMessage) {

                searchMessage.style.display =
                    "none";

            }


            if (clearSearch) {

                clearSearch.style.display =
                    "block";

            }


            /*
                Search through every
                book title.
            */

            searchCards.forEach(
                function (card) {

                    const title =
                        card.dataset.title || "";


                    if (
                        title.includes(
                            searchValue
                        )
                    ) {

                        card.style.display =
                            "block";

                        foundBooks++;

                    } else {

                        card.style.display =
                            "none";

                    }

                }
            );


            /*
                Show "No book found"
                only when nothing matches.
            */

            if (noResults) {

                noResults.style.display =
                    foundBooks === 0
                        ? "block"
                        : "none";

            }

        }
    );

}


/* ================= CLEAR SEARCH ================= */

if (clearSearch) {

    clearSearch.addEventListener(
        "click",
        function () {

            searchInput.value = "";

            searchInput.dispatchEvent(
                new Event("input")
            );

            searchInput.focus();

        }
    );

}


/* ================= SELECT BOOK ================= */

searchCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const bookId = card.dataset.bookId;

        console.log("Book selected:", bookId);

        // Send the selected book to Django
        window.location.href = `/add-favorite/${bookId}/`;

    });

});
/* ================= REMOVE FAVORITE ================= */

const removeButtons =
    document.querySelectorAll(
        ".remove-btn"
    );


removeButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const bookId =
                    button.dataset.bookId;


                console.log(
                    "Remove favorite:",
                    bookId
                );


                /*
                    We will connect this
                    to Django next.
                */

            }
        );

    }
);


/* ================= START ================= */

initTheme();

