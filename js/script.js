
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            if (navLinks.classList.contains("active")) {
                menuToggle.textContent = "✕";
                menuToggle.setAttribute("aria-expanded", "true");
            } else {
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

    // C++ typing animation with syntax highlighting
    const codeElement = document.getElementById("typing-code");

    if (codeElement) {
        const originalHTML = codeElement.innerHTML;
        const tempElement = document.createElement("div");
        tempElement.innerHTML = originalHTML;

        const characters = [];

        function collectCharacters(node, className = "") {
            node.childNodes.forEach(child => {
                if (child.nodeType === Node.TEXT_NODE) {
                    for (const char of child.textContent) {
                        characters.push({
                            char: char,
                            className: className
                        });
                    }
                } else if (child.nodeType === Node.ELEMENT_NODE) {
                    const childClass = child.className || className;
                    collectCharacters(child, childClass);
                }
            });
        }

        collectCharacters(tempElement);
        codeElement.textContent = "";

        let index = 0;

        function typeCode() {
            if (index >= characters.length) {
                const cursor = document.createElement("span");
                cursor.className = "typing-cursor";
                cursor.textContent = "|";
                cursor.setAttribute("aria-hidden", "true");
                codeElement.appendChild(cursor);
                return;
            }

            const item = characters[index];
            const span = document.createElement("span");

            span.textContent = item.char;

            if (item.className) {
                span.className = item.className;
            }

            codeElement.appendChild(span);
            index++;

            setTimeout(typeCode, 30);
        }

        setTimeout(typeCode, 800);
    }

    // Active navigation link based on scroll position
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(link => {
                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, {
        rootMargin: "-25% 0px -60% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Handle active navigation at page top and bottom
    function updateNavigationPosition() {
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        const atTop = window.scrollY <= 5;

        if (atTop) {
            navItems.forEach(link => link.classList.remove("active"));
            return;
        }

        if (atBottom) {
            navItems.forEach(link => link.classList.remove("active"));

            const contactLink = document.querySelector(
                '.nav-links a[href="#contact"]'
            );

            if (contactLink) {
                contactLink.classList.add("active");
            }
        }
    }

    window.addEventListener("scroll", updateNavigationPosition);

    // Scroll reveal animations
    const revealElements = document.querySelectorAll(
        ".about-intro, .highlight-card, .experience-card, .skill-card, .project-card, .contact-content, .footer"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    } else {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    } else {
                        entry.target.classList.remove("visible");
                    }
                });
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }

});
