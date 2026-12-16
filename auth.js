// =================================
// CYBER SHIELD - REGISTRATION
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const email = document.getElementById("email").value.trim();
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("registerMessage");

            if (!fullName || !email || !username || !password || !confirmPassword) {
                message.style.color = "#ff6b6b";
                message.textContent = "Please fill all fields.";
                return;
            }

            if (password.length < 8) {
                message.style.color = "#ff6b6b";
                message.textContent = "Password must contain at least 8 characters.";
                return;
            }

            if (password !== confirmPassword) {
                message.style.color = "#ff6b6b";
                message.textContent = "Passwords do not match.";
                return;
            }

            message.style.color = "#42e6a4";
            message.textContent = "Registration form validated successfully!";

            // Demo only: no account is created or password stored.
        });

    }

});
// =================================
// CYBER SHIELD - LOGIN
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const username = document.getElementById("loginUsername").value.trim();
            const password = document.getElementById("loginPassword").value;
            const message = document.getElementById("loginMessage");

            if (username === "" || password === "") {
                message.style.color = "#ff6b6b";
                message.textContent = "Please enter all details.";
                return;
            }

            message.style.color = "#ffb45c";
            message.textContent = "Login backend is not connected yet.";

        });

    }

});