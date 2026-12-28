
"use strict";

/* =========================================
   UPSTORY PREMIUM 7.0
   IndexedDB Local Stories
   24 Hours Expiration
========================================= */

const DB_NAME = "UpStoryPremium60";
const STORE_NAME = "stories";
const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 15 * 1024 * 1024;
const VIEW_DURATION = 6000;

let db = null;
let stories = [];
let selectedFile = null;

let currentIndex = 0;
let viewerTimer = null;
let progressTimer = null;
let viewerStart = 0;
let elapsed = 0;
let paused = false;

const $ = id => document.getElementById(id);

const avatarURL =
    "https://cdn.upanhlaylink.com/i/7KlbleXR.jpeg";

/* DATABASE */

function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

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

            db.onversionchange = () => db.close();

            resolve(db);
        };

        request.onerror = () => reject(request.error);
    });
}

function getAll() {
    return new Promise((resolve, reject) => {
        const request = db
            .transaction(STORE_NAME, "readonly")
            .objectStore(STORE_NAME)
            .getAll();

        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
    });
}

function addStory(story) {
    return new Promise((resolve, reject) => {
        const request = db
            .transaction(STORE_NAME, "readwrite")
            .objectStore(STORE_NAME)
            .add(story);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function removeStory(id) {
    return new Promise((resolve, reject) => {
        const request = db
            .transaction(STORE_NAME, "readwrite")
            .objectStore(STORE_NAME)
            .delete(id);

        request.onsuccess = resolve;
        request.onerror = () => reject(request.error);
    });
}

/* STORY DATA */

function storyTime(story) {
    const value =
        story.createdAt ??
        story.timestamp ??
        story.created ??
        story.time ??
        story.date;

    if (typeof value === "number") return value;

    if (typeof value === "string") {
        const result = Date.parse(value);
        if (!Number.isNaN(result)) return result;
    }

    return 0;
}

function storyMedia(story) {
    return story.media ??
           story.data ??
           story.src ??
           story.url ??
           story.file ??
           "";
}

function storyType(story) {
    const type =
        story.mediaType ??
        story.type ??
        story.mimeType ??
        "";

    if (String(type).startsWith("video")) return "video";
    if (String(type).startsWith("image")) return "image";

    const src = storyMedia(story);

    if (String(src).startsWith("data:video/")) return "video";

    return "image";
}

function storyCaption(story) {
    return story.caption ?? story.text ?? "";
}

/* EXPIRE STORIES */

async function cleanExpired() {
    const now = Date.now();

    const expired = stories.filter(story => {
        const created = storyTime(story);

        return !created || now - created >= STORY_LIFETIME;
    });

    for (const story of expired) {
        await removeStory(story.id);
    }

    stories = stories.filter(story => !expired.includes(story));
}

/* REFRESH */

async function refreshStories() {
    try {
        stories = await getAll();

        await cleanExpired();

        stories.sort((a, b) => storyTime(b) - storyTime(a));

        renderStories();

    } catch (error) {
        console.error("Refresh Story:", error);
    }
}

/* RENDER */

function renderStories() {
    const list = $("storyList");

    list.innerHTML = "";

    const addItem = document.createElement("div");
    addItem.className = "story-item";
    addItem.onclick = openUpload;

    addItem.innerHTML = `
        <div class="story-ring add-ring">
            <img src="${avatarURL}" alt="Avatar">
        </div>
        <div class="story-name">Thêm Story</div>
    `;

    list.appendChild(addItem);

    stories.forEach((story, index) => {
        const item = document.createElement("div");

        item.className = "story-item";

        item.innerHTML = `
            <div class="story-ring">
                <img src="${avatarURL}" alt="Story">
            </div>
            <div class="story-name">Story ${index + 1}</div>
        `;

        item.onclick = () => openViewer(index);

        list.appendChild(item);
    });

    $("storyCount").textContent = stories.length + " Story";

    $("emptyState").style.display =
        stories.length ? "none" : "block";

    $("myStoryCard").hidden = !stories.length;

    if (stories.length) {
        const remaining =
            STORY_LIFETIME - (Date.now() - storyTime(stories[0]));

        $("myStoryInfo").textContent =
            stories.length + " Story · " + formatRemaining(remaining);
    }
}

function formatRemaining(ms) {
    if (ms <= 0) return "Đã hết hạn";

    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);

    return hours + " giờ " + minutes + " phút còn lại";
}

/* UPLOAD */

function openUpload() {
    $("uploadModal").classList.add("show");
}

function closeUpload() {
    $("uploadModal").classList.remove("show");
}

$("storyFile").addEventListener("change", event => {
    selectedFile = event.target.files[0] || null;

    $("imagePreview").style.display = "none";
    $("videoPreview").style.display = "none";

    if (!selectedFile) return;

    if (selectedFile.size > MAX_FILE_SIZE) {
        alert("File tối đa 15MB.");
        selectedFile = null;
        event.target.value = "";
        return;
    }

    if (!selectedFile.type.startsWith("image/") &&
        !selectedFile.type.startsWith("video/")) {
        alert("Chỉ hỗ trợ ảnh và video.");
        selectedFile = null;
        return;
    }

    const url = URL.createObjectURL(selectedFile);

    if (selectedFile.type.startsWith("video/")) {
        $("videoPreview").src = url;
        $("videoPreview").style.display = "block";
    } else {
        $("imagePreview").src = url;
        $("imagePreview").style.display = "block";
    }
});

function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(file);
    });
}

async function saveStory() {
    if (!selectedFile) {
        alert("Bạn hãy chọn ảnh hoặc video.");
        return;
    }

    const button = $("submitStory");

    button.disabled = true;
    button.textContent = "Đang đăng...";

    try {
        const media = await fileToDataURL(selectedFile);

        const story = {
            media,
            mediaType: selectedFile.type,
            caption: $("storyCaption").value.trim(),
            createdAt: Date.now()
        };

        await addStory(story);

        selectedFile = null;

        $("storyFile").value = "";
        $("storyCaption").value = "";

        closeUpload();

        await refreshStories();

    } catch (error) {
        console.error(error);
        alert("Không thể lưu Story. Bộ nhớ trình duyệt có thể đã đầy.");
    } finally {
        button.disabled = false;
        button.textContent = "Đăng Story";
    }
}

/* VIEWER */

function openViewer(index) {
    if (!stories.length) return;

    currentIndex = index;
    elapsed = 0;
    paused = false;

    $("viewer").classList.add("show");

    showCurrentStory();
}

function showCurrentStory() {
    clearTimeout(viewerTimer);
    clearInterval(progressTimer);

    if (currentIndex < 0 || currentIndex >= stories.length) {
        closeViewer();
        return;
    }

    const story = stories[currentIndex];
    const media = storyMedia(story);
    const type = storyType(story);

    $("viewerImage").style.display = "none";
    $("viewerVideo").style.display = "none";

    $("viewerVideo").pause();
    $("viewerVideo").removeAttribute("src");

    if (type === "video") {
        $("viewerVideo").src = media;
        $("viewerVideo").style.display = "block";
        $("viewerVideo").muted = true;
        $("viewerVideo").play().catch(() => {});
    } else {
        $("viewerImage").src = media;
        $("viewerImage").style.display = "block";
    }

    $("viewerCaption").textContent = storyCaption(story);

    $("viewerTime").textContent =
        formatRemaining(STORY_LIFETIME - (Date.now() - storyTime(story)));

    $("progressFill").style.width = "0%";

    startProgress();
}

function startProgress() {
    viewerStart = Date.now();

    viewerTimer = setTimeout(() => {
        nextStory();
    }, VIEW_DURATION - elapsed);

    progressTimer = setInterval(() => {
        if (paused) return;

        const currentElapsed =
            elapsed + Date.now() - viewerStart;

        const percent =
            Math.min(100, currentElapsed / VIEW_DURATION * 100);

        $("progressFill").style.width = percent + "%";
    }, 50);
}

function togglePause() {
    paused = !paused;

    if (paused) {
        elapsed += Date.now() - viewerStart;

        clearTimeout(viewerTimer);
        clearInterval(progressTimer);

        $("viewerVideo").pause();

        $("pauseBtn").textContent = "▶";
    } else {
        $("viewerVideo").play().catch(() => {});

        $("pauseBtn").textContent = "Ⅱ";

        startProgress();
    }
}

function nextStory() {
    clearTimeout(viewerTimer);
    clearInterval(progressTimer);

    currentIndex++;

    if (currentIndex >= stories.length) {
        closeViewer();
        return;
    }

    elapsed = 0;
    paused = false;

    showCurrentStory();
}

function previousStory() {
    clearTimeout(viewerTimer);
    clearInterval(progressTimer);

    currentIndex = Math.max(0, currentIndex - 1);

    elapsed = 0;
    paused = false;

    showCurrentStory();
}

function closeViewer() {
    clearTimeout(viewerTimer);
    clearInterval(progressTimer);

    $("viewer").classList.remove("show");

    $("viewerVideo").pause();
    $("viewerVideo").removeAttribute("src");
}

/* DELETE */

async function deleteAllStories() {
    if (!confirm("Xóa toàn bộ Story của bạn?")) return;

    for (const story of stories) {
        await removeStory(story.id);
    }

    stories = [];

    await refreshStories();

    closeViewer();
}

/* SWIPE */

let touchStartX = 0;

$("viewer").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

$("viewer").addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;

    if (delta > 60) previousStory();
    if (delta < -60) nextStory();
}, { passive: true });

/* KEYBOARD */

document.addEventListener("keydown", event => {
    if (!$("viewer").classList.contains("show")) return;

    if (event.key === "ArrowRight") nextStory();
    if (event.key === "ArrowLeft") previousStory();
    if (event.key === "Escape") closeViewer();
});

/* INIT */

async function init() {
    try {
        await openDB();
        await refreshStories();

        setInterval(refreshStories, 15000);

    } catch (error) {
        console.error(error);
        alert("Không thể mở bộ nhớ Story trên trình duyệt.");
    }
}

init();
