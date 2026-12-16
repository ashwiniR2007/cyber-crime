// ================================
// CYBER SHIELD - LEADERBOARD
// ================================

document.addEventListener("DOMContentLoaded", function () {

    const leaderboardBody = document.getElementById("leaderboardBody");

    if (!leaderboardBody) return;

    const players = [
        { name: "CyberMaster", score: 950 },
        { name: "SafeSurfer", score: 850 },
        { name: "DigitalStar", score: 780 },
        { name: "NetGuardian", score: 700 },
        { name: "CyberLearner", score: 650 }
    ];

    // Sort players by highest score
    players.sort(function (a, b) {
        return b.score - a.score;
    });

    leaderboardBody.innerHTML = "";

    players.forEach(function (player, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${player.name}</td>
            <td>${player.score}</td>
        `;

        leaderboardBody.appendChild(row);

    });

});