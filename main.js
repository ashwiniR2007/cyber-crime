// =================================
// CYBER SHIELD - MAIN JAVASCRIPT
// =================================

document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll(
        '.navbar a[href^="#"]'
    );

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector(".custom-navbar");

    window.addEventListener("scroll", function () {

        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = "rgba(8, 13, 27, 0.98)";
            } else {
                navbar.style.background = "rgba(8, 13, 27, 0.95)";
            }
        }

    });

    // Current year in footer
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});