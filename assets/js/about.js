
/* ========================================
   ABOUT ME - JAVASCRIPT
   Nguyen Le Thanh Loc
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       MOBILE NAVIGATION
    ======================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            });

        });

        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navigation.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            }

        });
    }


    /* ========================================
       HERO PROFILE IMAGE SWITCHER
    ======================================== */

    const heroImageSwitcher =
        document.getElementById("heroImageSwitcher");

    const heroProfileImage =
        document.getElementById("heroProfileImage");

    const heroImages = [
        "https://cdn.upanhlaylink.com/i/sooqdfiN.jpeg",
        "https://cdn.upanhlaylink.com/i/VBvyioYw.jpeg"
    ];

    let currentHeroImage = 0;
    let isSwitching = false;

    if (heroImageSwitcher && heroProfileImage) {

        heroImageSwitcher.style.cursor = "pointer";

        function switchHeroImage() {

            if (isSwitching) return;

            isSwitching = true;

            const nextIndex =
                (currentHeroImage + 1) % heroImages.length;

            const preloadImage = new Image();

            preloadImage.onload = () => {

                heroProfileImage.style.opacity = "0";

                setTimeout(() => {

                    heroProfileImage.src =
                        heroImages[nextIndex];

                    currentHeroImage = nextIndex;

                    heroProfileImage.style.opacity = "1";

                    isSwitching = false;

                }, 180);

            };

            preloadImage.onerror = () => {

                console.error(
                    "Không thể tải ảnh:",
                    heroImages[nextIndex]
                );

                isSwitching = false;
            };

            preloadImage.src = heroImages[nextIndex];
        }

        heroImageSwitcher.addEventListener(
            "click",
            switchHeroImage
        );

        console.log("HERO IMAGE SWITCHER: READY");
    }


    /* ========================================
       CURRENT YEAR
    ======================================== */

    const yearElement =
        document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ========================================
       BANKING COPY FUNCTION
    ======================================== */

    document.querySelectorAll(".copy-bank").forEach(button => {

        button.addEventListener("click", async () => {

            const bank = button.dataset.copy;

            const accountElement = document.getElementById(
                bank === "vcb" ? "vcb-number" : "mb-number"
            );

            const accountNumber =
                accountElement?.textContent.trim();

            const textElement = button.querySelector("span");
            const iconElement = button.querySelector("i");

            if (!textElement || !iconElement) return;

            if (
                !accountNumber ||
                accountNumber.startsWith("YOUR_")
            ) {

                textElement.textContent =
                    "CHƯA CÓ SỐ TÀI KHOẢN";

                setTimeout(() => {
                    textElement.textContent = "SAO CHÉP";
                }, 1800);

                return;
            }

            try {

                if (!navigator.clipboard) {
                    throw new Error("Clipboard unavailable");
                }

                await navigator.clipboard.writeText(
                    accountNumber
                );

                textElement.textContent = "ĐÃ SAO CHÉP";

                iconElement.className =
                    "fa-solid fa-check";

                button.classList.add("copied");

                setTimeout(() => {

                    textElement.textContent = "SAO CHÉP";

                    iconElement.className =
                        "fa-regular fa-copy";

                    button.classList.remove("copied");

                }, 1800);

            } catch (error) {

                textElement.textContent =
                    "KHÔNG THỂ SAO CHÉP";

                setTimeout(() => {
                    textElement.textContent = "SAO CHÉP";
                }, 1800);
            }

        });

    });


    /* ========================================
       SCROLL REVEAL
    ======================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .who-card, .story-card, " +
        ".vision-card, .social-link, .banking-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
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

});
