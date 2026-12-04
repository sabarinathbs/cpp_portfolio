
document.addEventListener("DOMContentLoaded", function () {


    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {
                menuToggle.textContent = "✕";
                menuToggle.setAttribute("aria-expanded", "true");
            }
            else {
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }

    const codeElement = document.getElementById("typing-code");
    if (codeElement) {
        const originalCode = codeElement.textContent;
        codeElement.textContent = "";

        let index = 0;

        function typeCode() {
            if (index < originalCode.length) {
                codeElement.textContent += originalCode.charAt(index);
                index++;
                setTimeout(typeCode, 30);
            }
        }

        setTimeout(typeCode, 800);
    }

});


