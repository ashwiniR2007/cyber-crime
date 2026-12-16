// =================================
// CYBER SHIELD - GAME SELECTION
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const gameButtons = document.querySelectorAll(".game-play-btn");

    gameButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const gameCard = button.closest(".game-card");
            const gameName = gameCard.querySelector("h4").textContent;

            // Save selected game name for the quiz page
            sessionStorage.setItem("selectedGame", gameName);

        });

    });

});