
/* ========================================
   MY GALLERY
   IMAGE DATABASE
   NGUYEN LE THANH LOC
======================================== */

// ========================================
// IMAGE DATABASE
// ========================================

const galleryImages = [

    {
        src: "https://cdn.upanhlaylink.com/i/34SGMR6u.jpeg",
        title: "Photo Collection 01"
    },

    {
        src: "images/gallery-02.jpg",
        title: "Photo Collection 02"
    },

    {
        src: "images/gallery-03.jpg",
        title: "Photo Collection 03"
    },

    {
        src: "images/gallery-04.jpg",
        title: "Photo Collection 04"
    },

    {
        src: "images/gallery-05.jpg",
        title: "Photo Collection 05"
    },

    {
        src: "images/gallery-06.jpg",
        title: "Photo Collection 06"
    },

    {
        src: "images/gallery-07.jpg",
        title: "Photo Collection 07"
    },

    {
        src: "images/gallery-08.jpg",
        title: "Photo Collection 08"
    }

];


// ========================================
// RENDER GALLERY
// ========================================

function renderGallery(container, images) {

    if (!container) return;

    container.innerHTML = "";

    images.forEach((image, index) => {

        const item = document.createElement("div");

        item.className = "gallery-image";

        const img = document.createElement("img");

        img.src = image.src;
        img.alt = image.title;
        img.loading = "lazy";

        img.onerror = () => {
            item.classList.add("image-error");
        };

        item.appendChild(img);

        item.addEventListener("click", () => {
            openLightbox(index);
        });

        container.appendChild(item);

    });

}


// ========================================
// MAIN PAGE
// ONLY 4 IMAGES
// ========================================

const galleryPreview = document.getElementById(
    "galleryPreview"
);

if (galleryPreview) {

    renderGallery(
        galleryPreview,
        galleryImages.slice(0, 4)
    );

}


// ========================================
// IMAGE PAGE
// ALL IMAGES
// ========================================

const galleryGrid = document.getElementById(
    "galleryGrid"
);

if (galleryGrid) {

    renderGallery(
        galleryGrid,
        galleryImages
    );

    const photoCount = document.getElementById(
        "photoCount"
    );

    if (photoCount) {

        photoCount.textContent =
            `${galleryImages.length} PHOTOS`;

    }

}


// ========================================
// LIGHTBOX
// ========================================

const lightbox = document.getElementById(
    "imageLightbox"
);

const lightboxImage = document.getElementById(
    "lightboxImage"
);

const lightboxCaption = document.getElementById(
    "lightboxCaption"
);

let currentImageIndex = 0;


// OPEN IMAGE

function openLightbox(index) {

    if (!lightbox || !galleryImages[index]) return;

    currentImageIndex = index;

    showLightboxImage();

    lightbox.classList.add("open");

    document.body.style.overflow = "hidden";

}


// DISPLAY IMAGE

function showLightboxImage() {

    const image = galleryImages[currentImageIndex];

    if (!image) return;

    lightboxImage.src = image.src;

    lightboxImage.alt = image.title;

    lightboxCaption.textContent = image.title;

}


// CLOSE IMAGE

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");

    document.body.style.overflow = "";

}


// NEXT IMAGE

function nextImage() {

    currentImageIndex =
        (currentImageIndex + 1) % galleryImages.length;

    showLightboxImage();

}


// PREVIOUS IMAGE

function previousImage() {

    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length)
        % galleryImages.length;

    showLightboxImage();

}


// ========================================
// BUTTON EVENTS
// ========================================

document.getElementById("lightboxClose")
    ?.addEventListener("click", closeLightbox);

document.getElementById("lightboxNext")
    ?.addEventListener("click", nextImage);

document.getElementById("lightboxPrev")
    ?.addEventListener("click", previousImage);


// CLICK OUTSIDE TO CLOSE

lightbox?.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// ========================================
// KEYBOARD CONTROLS
// ========================================

document.addEventListener("keydown", event => {

    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

});

/* ========================================
   AUTOMATIC COPYRIGHT YEAR
======================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}