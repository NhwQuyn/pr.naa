
/* ========================================
   NOTES & THOUGHTS - JAVASCRIPT
   Nguyen Le Thanh Loc
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       CURRENT YEAR
    ======================================== */

    const yearElement = document.getElementById("noteYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ========================================
       NOTE IMAGE - ERROR HANDLING
    ======================================== */

    const noteImages = document.querySelectorAll(".note-image img");

    noteImages.forEach((img) => {

        img.addEventListener("error", () => {
            console.warn("Note image could not be loaded:", img.src);
        });

    });


    /* ========================================
       SECOND IMAGE SWITCHER
    ======================================== */

    const imageSwitcher = document.getElementById("noteImageSwitcher");
    const switchImageElement = document.getElementById("noteMainImage");

    const images = [
        "https://cdn.upanhlaylink.com/i/6urdXfKW.jpeg",
        "https://cdn.upanhlaylink.com/i/poeE2eYP.jpeg"
    ];

    let currentImage = 0;

    if (imageSwitcher && switchImageElement) {

        imageSwitcher.setAttribute("role", "button");
        imageSwitcher.setAttribute("tabindex", "0");

        imageSwitcher.setAttribute(
            "aria-label",
            "Tap to switch between images"
        );

        function switchImage() {

            currentImage = (currentImage + 1) % images.length;

            switchImageElement.src = images[currentImage];

            switchImageElement.alt =
                `Notes Image ${currentImage + 1}`;

        }

        /* MOUSE / TOUCH */

        imageSwitcher.addEventListener("click", switchImage);


        /* KEYBOARD */

        imageSwitcher.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                switchImage();

            }

        });

    }

});
