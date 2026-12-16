document.addEventListener("DOMContentLoaded", function () {

    // Get the saved quiz score
    const savedScore = localStorage.getItem("totalScore");

    const scoreElement = document.getElementById("totalScore");

    if (scoreElement) {
        scoreElement.textContent = savedScore || "0";
    }

    // Display welcome message
    const username = localStorage.getItem("username");

    const welcomeHeading = document.querySelector(".dashboard-welcome h1");

    if (username && welcomeHeading) {
        welcomeHeading.innerHTML = "Welcome, <span>" + username + "!</span>";
    }

});
