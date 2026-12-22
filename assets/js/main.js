// ==========================
// AALDIOS CONVERT
// GSAP ANIMATIONS
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".tool-card");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const noResults = document.getElementById("noResults");

    // ======================
    // SEARCH TOOLS
    // ======================

    function searchTools() {

        const keyword = searchInput.value
            .toLowerCase()
            .trim();

        let visibleCount = 0;

        cards.forEach(card => {

            const name = card.dataset.name.toLowerCase();

            const match = name.includes(keyword);

            card.style.display = match ? "block" : "none";

            if (match) visibleCount++;

        });

        noResults.style.display =
            visibleCount === 0 ? "block" : "none";

    }

    searchButton.addEventListener("click", searchTools);

    searchInput.addEventListener("input", searchTools);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            searchTools();
        }

    });


    // ======================
    // GSAP ANIMATION
    // ======================

    if (window.gsap) {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) return;

        gsap.registerPlugin(ScrollTrigger);

        // Navbar
        gsap.from(".navbar", {
            y: -35,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });

        // Hero badge
        gsap.from(".hero-badge", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            delay: 0.2
        });

        // Hero title
        gsap.from(".hero h1", {
            y: 55,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: "power3.out"
        });

        // Hero description
        gsap.from(".hero-description", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            delay: 0.5
        });

        // Search box
        gsap.from(".search-box", {
            scale: 0.92,
            opacity: 0,
            duration: 0.8,
            delay: 0.7,
            ease: "back.out(1.5)"
        });

        // Hero features
        gsap.from(".hero-features span", {
            y: 15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            delay: 0.8
        });

        // Tools cards
        gsap.from(".tool-card", {

            scrollTrigger: {
                trigger: ".tools-grid",
                start: "top 85%"
            },

            y: 45,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out"

        });

        // Category animation
        gsap.utils.toArray(".category-content").forEach(section => {

            gsap.from(section.children, {

                scrollTrigger: {
                    trigger: section,
                    start: "top 85%"
                },

                y: 35,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2

            });

        });

        // About section
        gsap.from(".about-content > *", {

            scrollTrigger: {
                trigger: ".about-section",
                start: "top 80%"
            },

            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15

        });

        // Footer
        gsap.from(".footer-content", {

            scrollTrigger: {
                trigger: ".footer",
                start: "top 90%"
            },

            y: 30,
            opacity: 0,
            duration: 0.8

        });

    }

});
