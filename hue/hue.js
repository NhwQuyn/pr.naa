
/* ========================================
   HUE - VIETNAM JAVASCRIPT
   Nguyen Le Thanh Loc
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* CURRENT YEAR */

    const yearElement = document.getElementById("hueYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".hue-section-heading, " +
        ".hue-about-content, " +
        ".hue-card, " +
        ".hue-culture-content > div, " +
        ".hue-nature, " +
        ".hue-cuisine-list > div, " +
        ".hue-closing"
    );

    revealElements.forEach(element => {
        element.classList.add("hue-reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* BACK TO TOP */

    const topButton = document.getElementById("hueTop");

    if (topButton) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                topButton.classList.add("visible");
            } else {
                topButton.classList.remove("visible");
            }

        }, { passive: true });

        topButton.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* IMAGE ERROR HANDLING */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {
            console.warn("Không thể tải ảnh:", image.src);
        });

    });

});
