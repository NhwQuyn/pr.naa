
"use strict";

/* =========================
   STORIES SYSTEM
   INDEXED DB + 24H EXPIRY
========================= */

const DB_NAME = "nglethlocStoriesDB";
const DB_VERSION = 1;
const STORE_NAME = "stories";

const EXPIRY_TIME = 24 * 60 * 60 * 1000;
const VIEW_TIME = 6000;

let db;
let stories = [];
let currentStory = 0;
let viewerTimer = null;
let viewerStart = null;
let previewURL = null;
let selectedFile = null;

/* ELEMENTS */

const storiesList = document.getElementById("storiesList");
const storiesEmpty = document.getElementById("storiesEmpty");

const uploadModal = document.getElementById("uploadModal");
const storyFile = document.getElementById("storyFile");
const uploadPreview = document.getElementById("uploadPreview");
const storyCaption = document.getElementById("storyCaption");

const storyViewer = document.getElementById("storyViewer");
const viewerMedia = document.getElementById("viewerMedia");
const viewerCaption = document.getElementById("viewerCaption");
const viewerTime = document.getElementById("viewerTime");
const viewerProgress = document.getElementById("viewerProgress");

/* OPEN DATABASE */

function openDatabase() {
    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = () => {
            const database = request.result;

            if (!database.objectStoreNames.contains(STORE_NAME)) {
                database.createObjectStore(STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };

        request.onerror = () => reject(request.error);
    });
}

/* DATABASE HELPERS */

function getAllStories() {
    return new Promise((resolve, reject) => {

        const transaction = db.transaction(STORE_NAME, "readonly");
        const store = transaction.objectStore(STORE_NAME);

        const request = store.getAll();

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function saveStory(story) {
    return new Promise((resolve, reject) => {

        const transaction = db.transaction(STORE_NAME, "readwrite");
        const request = transaction.objectStore(STORE_NAME).add(story);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function deleteStory(id) {
    return new Promise((resolve, reject) => {

        const transaction = db.transaction(STORE_NAME, "readwrite");

        transaction.objectStore(STORE_NAME).delete(id);

        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
    });
}

/* EXPIRE STORIES */

async function cleanExpiredStories() {

    const allStories = await getAllStories();
    const now = Date.now();

    for (const story of allStories) {

        if (now - story.createdAt >= EXPIRY_TIME) {
            await deleteStory(story.id);
        }
    }

}

/* LOAD */

async function loadStories() {

    await cleanExpiredStories();

    stories = await getAllStories();

    stories.sort((a, b) => a.createdAt - b.createdAt);

    renderStories();
}

/* RENDER STORY LIST */

function renderStories() {

    storiesList.innerHTML = "";

    const addButton = document.createElement("button");

    addButton.className = "story-add";

    addButton.innerHTML = `
        <span class="story-add-avatar">
            <img src="https://cdn.upanhlaylink.com/i/sooqdfiN.jpeg" alt="Your avatar">
            <span class="story-add-plus">+</span>
        </span>
        <span class="story-add-label">Your Story</span>
    `;

    addButton.addEventListener("click", openUpload);

    storiesList.appendChild(addButton);

    stories.forEach((story, index) => {

        const item = document.createElement("button");

        item.className = "story-item";

        item.innerHTML = `
            <span class="story-item-avatar">
                <img src="https://cdn.upanhlaylink.com/i/sooqdfiN.jpeg" alt="Story">
            </span>
            <span class="story-item-label">Moment ${index + 1}</span>
        `;

        item.addEventListener("click", () => openViewer(index));

        storiesList.appendChild(item);
    });

    storiesEmpty.style.display = stories.length ? "none" : "block";
}

/* UPLOAD */

function openUpload() {

    uploadModal.classList.add("active");

    selectedFile = null;
    storyFile.value = "";
    storyCaption.value = "";

    uploadPreview.innerHTML = "";

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }
}

function closeUpload() {

    uploadModal.classList.remove("active");

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }

    selectedFile = null;
    uploadPreview.innerHTML = "";
}

/* SELECT FILE */

storyFile.addEventListener("change", () => {

    const file = storyFile.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {

        alert("Please choose an image or video file.");
        storyFile.value = "";
        return;
    }

    if (file.size > 100 * 1024 * 1024) {

        alert("File size must be under 100 MB.");
        storyFile.value = "";
        return;
    }

    selectedFile = file;

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    previewURL = URL.createObjectURL(file);

    uploadPreview.innerHTML = "";

    let media;

    if (file.type.startsWith("video/")) {
        media = document.createElement("video");
        media.controls = true;
    } else {
        media = document.createElement("img");
        media.alt = "Story preview";
    }

    media.src = previewURL;

    uploadPreview.appendChild(media);
});

/* PUBLISH */

document.getElementById("publishStory").addEventListener("click", async () => {

    if (!selectedFile) {
        alert("Please select a photo or video first.");
        return;
    }

    const story = {
        file: selectedFile,
        type: selectedFile.type.startsWith("video/") ? "video" : "image",
        caption: storyCaption.value.trim(),
        createdAt: Date.now()
    };

    try {

        await saveStory(story);

        closeUpload();

        await loadStories();

    } catch (error) {

        console.error(error);

        alert("Unable to save this Story. Please try again.");

    }

});

/* VIEWER */

function openViewer(index) {

    currentStory = index;

    storyViewer.classList.add("active");

    showCurrentStory();
}

function showCurrentStory() {

    clearTimeout(viewerTimer);

    if (currentStory < 0 || currentStory >= stories.length) {
        closeViewer();
        return;
    }

    const story = stories[currentStory];

    viewerMedia.innerHTML = "";

    const url = URL.createObjectURL(story.file);

    let media;

    if (story.type === "video") {

        media = document.createElement("video");

        media.src = url;
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;

    } else {

        media = document.createElement("img");

        media.src = url;
        media.alt = "Story image";

    }

    viewerMedia.appendChild(media);

    viewerCaption.textContent = story.caption || "";

    viewerTime.textContent = getTimeLabel(story.createdAt);

    viewerProgress.style.setProperty("--progress", "0%");

    viewerStart = Date.now();

    animateProgress();

    viewerTimer = setTimeout(() => {
        nextStory();
    }, VIEW_TIME);

}

function animateProgress() {

    if (!storyViewer.classList.contains("active")) return;

    const elapsed = Date.now() - viewerStart;

    const progress = Math.min(
        100,
        (elapsed / VIEW_TIME) * 100
    );

    viewerProgress.style.setProperty(
        "--progress",
        progress + "%"
    );

    if (progress < 100) {
        requestAnimationFrame(animateProgress);
    }
}

/* NEXT / PREVIOUS */

function nextStory() {

    currentStory++;

    if (currentStory >= stories.length) {
        closeViewer();
        return;
    }

    showCurrentStory();
}

function previousStory() {

    currentStory--;

    if (currentStory < 0) {
        currentStory = 0;
    }

    showCurrentStory();
}

/* CLOSE */

function closeViewer() {

    clearTimeout(viewerTimer);

    storyViewer.classList.remove("active");

    viewerMedia.innerHTML = "";

}

/* TIME LABEL */

function getTimeLabel(timestamp) {

    const minutes = Math.floor(
        (Date.now() - timestamp) / 60000
    );

    if (minutes < 1) return "Just now";

    if (minutes < 60) return minutes + "m ago";

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return hours + "h ago";

    return "Expired";
}

/* EVENTS */

document.getElementById("addStoryBtn").addEventListener("click", openUpload);

document.getElementById("emptyAddBtn").addEventListener("click", openUpload);

document.getElementById("closeUpload").addEventListener("click", closeUpload);

document.getElementById("closeViewer").addEventListener("click", closeViewer);

document.getElementById("viewerNext").addEventListener("click", nextStory);

document.getElementById("viewerPrev").addEventListener("click", previousStory);

/* KEYBOARD */

document.addEventListener("keydown", event => {

    if (!storyViewer.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeViewer();
    }

    if (event.key === "ArrowRight") {
        nextStory();
    }

    if (event.key === "ArrowLeft") {
        previousStory();
    }

});

/* INIT */

(async function initStories() {

    try {

        await openDatabase();

        await loadStories();

    } catch (error) {

        console.error("Stories initialization error:", error);

        alert("Stories storage is not available in this browser.");

    }

})();
