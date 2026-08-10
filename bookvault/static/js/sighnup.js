const form = document.getElementById("signupForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("passwordMessage");
const button = document.getElementById("signupBtn");


function checkPassword() {

    if (confirmPassword.value === "") {
        message.textContent = "";
        button.disabled = false;
        return;
    }

    if (password.value === confirmPassword.value) {

        message.textContent = "Passwords match ✓";
        message.style.color = "#2E7D32";

        button.disabled = false;

    } else {

        message.textContent = "Passwords do not match";
        message.style.color = "#D32F2F";

        button.disabled = true;
    }
}


password.addEventListener("input", checkPassword);

confirmPassword.addEventListener("input", checkPassword);


form.addEventListener("submit", function(event) {

    if (password.value !== confirmPassword.value) {

        event.preventDefault();

        message.textContent = "Passwords do not match";
        message.style.color = "#D32F2F";

    }

});