
/* ========================================
   NOTES & THOUGHTS - JAVASCRIPT
   Nguyen Le Thanh Loc
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* CURRENT YEAR */

    const yearElement = document.getElementById("noteYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* NOTE IMAGE */

    const noteImage = document.querySelector(".note-image img");

    if (noteImage) {

        noteImage.addEventListener("error", () => {
            console.warn("Note image could not be loaded.");
        });

    }

});
