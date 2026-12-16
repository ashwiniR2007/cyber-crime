// =================================
// CYBER SHIELD - QUIZ FUNCTIONALITY
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const questions = [
        {
            question: "What should you do if you receive a suspicious email?",
            options: [
                "Click every link",
                "Share your password",
                "Verify the sender carefully",
                "Ignore all security warnings"
            ],
            answer: 2,
            explanation: "Always verify the sender and avoid suspicious links."
        },
        {
            question: "Which is the safest password practice?",
            options: [
                "Use your name",
                "Use a long, unique password",
                "Use 123456",
                "Share passwords with friends"
            ],
            answer: 1,
            explanation: "Long and unique passwords help protect your accounts."
        },
        {
            question: "What is phishing?",
            options: [
                "A computer game",
                "A type of online shopping",
                "A method of stealing information through fake messages",
                "A software update"
            ],
            answer: 2,
            explanation: "Phishing uses deceptive messages to trick people into revealing information."
        },
        {
            question: "What should you do before shopping on an unfamiliar website?",
            options: [
                "Check whether the website is trustworthy",
                "Share your password",
                "Ignore website warnings",
                "Pay immediately"
            ],
            answer: 0,
            explanation: "Check the website, seller details and payment safety before buying."
        },
        {
            question: "Which information should you avoid sharing publicly?",
            options: [
                "Favourite movie",
                "Favourite colour",
                "Home address and passwords",
                "Favourite sport"
            ],
            answer: 2,
            explanation: "Keep sensitive personal information private."
        },
        {
            question: "What should you do if someone cyberbullies you?",
            options: [
                "Respond with insults",
                "Save evidence, block and report them",
                "Share their personal details",
                "Ignore your safety"
            ],
            answer: 1,
            explanation: "Save relevant evidence and report the behaviour to a trusted adult or platform."
        },
        {
            question: "Why are software updates important?",
            options: [
                "They only change colours",
                "They make passwords public",
                "They can fix security weaknesses",
                "They remove all files"
            ],
            answer: 2,
            explanation: "Updates often include important security fixes."
        },
        {
            question: "What is two-factor authentication?",
            options: [
                "Using two usernames",
                "An extra step to verify your identity",
                "Sharing two passwords",
                "Creating two social accounts"
            ],
            answer: 1,
            explanation: "Two-factor authentication adds another layer of account protection."
        },
        {
            question: "What should you do with an unexpected attachment?",
            options: [
                "Open it immediately",
                "Forward it to everyone",
                "Verify the sender before opening it",
                "Upload it publicly"
            ],
            answer: 2,
            explanation: "Unexpected attachments may be unsafe. Verify the sender first."
        },
        {
            question: "What is a digital footprint?",
            options: [
                "A computer keyboard",
                "The trail of information you leave online",
                "A type of password",
                "A computer virus"
            ],
            answer: 1,
            explanation: "Your online activities can leave a digital footprint."
        }
    ];

    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("quizOptions");
    const questionCounter = document.getElementById("questionCounter");
    const questionNumber = document.getElementById("questionNumber");
    const progressBar = document.getElementById("quizProgress");
    const progressPercentage = document.getElementById("progressPercentage");
    const nextButton = document.getElementById("nextQuestionBtn");
    const feedback = document.getElementById("answerFeedback");
    const selectedGameName = document.getElementById("selectedGameName");

    if (!questionText || !optionsContainer || !nextButton) return;

    const gameName = sessionStorage.getItem("selectedGame");

    if (gameName && selectedGameName) {
        selectedGameName.textContent = "Selected Challenge: " + gameName;
    }

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function loadQuestion() {

        answered = false;

        const current = questions[currentQuestion];
        const questionPosition = currentQuestion + 1;
        const progress = (questionPosition / questions.length) * 100;

        questionText.textContent = current.question;

        questionCounter.textContent =
            "Question " + questionPosition + " of " + questions.length;

        questionNumber.textContent =
            "QUESTION " + String(questionPosition).padStart(2, "0");

        progressBar.style.width = progress + "%";
        progressPercentage.textContent = Math.round(progress) + "%";

        feedback.textContent = "";
        feedback.className = "answer-feedback";

        optionsContainer.innerHTML = "";

        current.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";
            button.textContent = String.fromCharCode(65 + index) + ". " + option;

            button.addEventListener("click", function () {
                checkAnswer(index);
            });

            optionsContainer.appendChild(button);

        });

        nextButton.disabled = true;

        nextButton.innerHTML = currentQuestion === questions.length - 1
            ? 'View Results <i class="bi bi-arrow-right"></i>'
            : 'Next Question <i class="bi bi-arrow-right"></i>';

    }

    function checkAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const current = questions[currentQuestion];
        const buttons = optionsContainer.querySelectorAll(".quiz-option");

        buttons.forEach(function (button) {
            button.disabled = true;
        });

        if (selectedIndex === current.answer) {

            score += 10;

            buttons[selectedIndex].classList.add("correct");

            feedback.textContent = "Correct! " + current.explanation;
            feedback.className = "answer-feedback success";

        } else {

            buttons[selectedIndex].classList.add("incorrect");
            buttons[current.answer].classList.add("correct");

            feedback.textContent = "Not quite. " + current.explanation;
            feedback.className = "answer-feedback error";

        }

        nextButton.disabled = false;

    }

    nextButton.addEventListener("click", function () {

        if (!answered) return;

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;
            loadQuestion();

        } else {

            // Save quiz result for the result page
            sessionStorage.setItem("quizScore", score);
            sessionStorage.setItem("totalQuestions", questions.length);
            sessionStorage.setItem("selectedGame", gameName || "Cyber Safety Quiz");

            window.location.href = "result.html";

        }

    });

    loadQuestion();

});
// =================================
// CYBER SHIELD - RESULT DISPLAY
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const scoreElement = document.getElementById("finalScore");

    // Run only on the result page
    if (!scoreElement) return;

    const score = Number(sessionStorage.getItem("quizScore")) || 0;
    const total = Number(sessionStorage.getItem("totalQuestions")) || 10;

    const correct = score / 10;
    const percentage = Math.round((score / (total * 10)) * 100);

    const correctElement = document.getElementById("correctAnswers");
    const totalElement = document.getElementById("totalQuestions");
    const messageElement = document.getElementById("resultMessage");
    const detailsElement = document.getElementById("resultDetails");

    scoreElement.textContent = score;
    correctElement.textContent = correct;
    totalElement.textContent = total;

    if (percentage >= 80) {

        messageElement.textContent = "Excellent Work!";
        detailsElement.textContent =
            "Amazing! You have demonstrated strong cyber safety awareness.";

    } else if (percentage >= 50) {

        messageElement.textContent = "Good Job!";
        detailsElement.textContent =
            "Good effort! Keep learning and improving your cyber safety knowledge.";

    } else {

        messageElement.textContent = "Keep Learning!";
        detailsElement.textContent =
            "Practice makes progress. Explore the awareness section and try again.";

    }

});