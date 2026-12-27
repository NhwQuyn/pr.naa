
"use strict";

/* =========================================
   LIFE HUB STORIES COMMUNITY
   Local browser storage only
========================================= */

const DB_NAME = "nglethlocStoriesDB";
const DB_VERSION = 2;
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";
const UPDATE_KEY = "nglethlocStoriesUpdate";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const IMAGE_VIDEO_TYPES = [
    "video/mp4",
    "video/webm"
];

let db;
let currentAccount = null;
let stories = [];

let selectedFile = null;
let previewURL = null;

let viewerStories = [];
let viewerIndex = 0;
let viewerURL = null;

let viewerTimer = null;
let viewerProgressTimer = null;
let viewerStartTime = 0;
let viewerDuration = 5000;

let cardURLs = [];
let publishing = false;
let refreshing = false;

/* =========================================
   ELEMENTS
========================================= */

const $ = id => document.getElementById(id);

const authModal = $("authModal");
const uploadModal = $("uploadModal");

const loginForm = $("loginForm");
const registerForm = $("registerForm");

const authMessage = $("authMessage");
const accountButton = $("accountButton");

const storyFile = $("storyFile");
const previewBox = $("previewBox");
const storyCaption = $("storyCaption");

const publishStory = $("publishStory");
const uploadStatus = $("uploadStatus");

const storyList = $("storyList");
const myStories = $("myStories");

const storyViewer = $("storyViewer");
const viewerContent = $("viewerContent");

const viewerOwner = $("viewerOwner");
const viewerCaption = $("viewerCaption");
const viewerProgress = $("viewerProgress");
const viewerTime = $("viewerTime");

/* =========================================
   UTILITIES
========================================= */

function toast(message) {
    const el = $("toast");

    if (!el) return;

    el.textContent = message;
    el.classList.add("show");

    clearTimeout(el._timer);

    el._timer = setTimeout(() => {
        el.classList.remove("show");
    }, 2500);
}

function createID() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) +
          Math.random().toString(36).slice(2);
}

function formatTime(timestamp) {
    const seconds = Math.floor(
        Math.max(0, Date.now() - timestamp) / 1000
    );

    if (seconds < 60) return "Vừa đăng";

    if (seconds < 3600) {
        return Math.floor(seconds / 60) + " phút trước";
    }

    if (seconds < 86400) {
        return Math.floor(seconds / 3600) + " giờ trước";
    }

    return "Đã đăng";
}

function getAccounts() {
    try {
        const data = JSON.parse(
            localStorage.getItem(ACCOUNT_KEY) || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveAccounts(accounts) {
    localStorage.setItem(
        ACCOUNT_KEY,
        JSON.stringify(accounts)
    );
}

async function hashPassword(password) {
    if (!crypto.subtle) {
        throw new Error("Crypto API không hỗ trợ.");
    }

    const buffer = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(password)
    );

    return Array.from(new Uint8Array(buffer))
        .map(v => v.toString(16).padStart(2, "0"))
        .join("");
}

function revokeURL(url) {
    if (url) URL.revokeObjectURL(url);
}

function clearCardURLs() {
    cardURLs.forEach(revokeURL);
    cardURLs = [];
}

function createCardURL(blob) {
    const url = URL.createObjectURL(blob);
    cardURLs.push(url);
    return url;
}

function safeStory(story) {
    return story &&
        story.id &&
        story.userId &&
        story.media &&
        story.createdAt &&
        story.expiresAt;
}

/* =========================================
   DATABASE
========================================= */

function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(
            DB_NAME,
            DB_VERSION
        );

        request.onupgradeneeded = event => {
            const database = event.target.result;

            if (!database.objectStoreNames.contains(STORE_NAME)) {
                const store = database.createObjectStore(
                    STORE_NAME,
                    { keyPath: "id" }
                );

                store.createIndex(
                    "createdAt",
                    "createdAt",
                    { unique: false }
                );

                store.createIndex(
                    "userId",
                    "userId",
                    { unique: false }
                );

                store.createIndex(
                    "expiresAt",
                    "expiresAt",
                    { unique: false }
                );
            }
        };

        request.onsuccess = () => {
            db = request.result;

            db.onversionchange = () => {
                db.close();
                db = null;
            };

            resolve(db);
        };

        request.onerror = () => reject(request.error);
    });
}

function getAllStories() {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            STORE_NAME,
            "readonly"
        );

        const request = transaction
            .objectStore(STORE_NAME)
            .getAll();

        request.onsuccess = () => {
            resolve(request.result || []);
        };

        request.onerror = () => reject(request.error);
    });
}

function saveStory(story) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction
            .objectStore(STORE_NAME)
            .put(story);

        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
    });
}

function deleteStory(id) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction
            .objectStore(STORE_NAME)
            .delete(id);

        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
    });
}

/* =========================================
   ACCOUNT SESSION
========================================= */

function loadSession() {
    const session = localStorage.getItem(SESSION_KEY);

    if (!session) {
        currentAccount = null;
        return;
    }

    currentAccount = getAccounts().find(
        account => account.id === session
    ) || null;

    if (!currentAccount) {
        localStorage.removeItem(SESSION_KEY);
    }
}

function updateAccountButton() {
    accountButton.textContent = currentAccount
        ? currentAccount.username + " · Đăng xuất"
        : "Đăng nhập";
}

accountButton.addEventListener("click", () => {
    if (currentAccount) {
        if (!confirm("Bạn muốn đăng xuất?")) return;

        localStorage.removeItem(SESSION_KEY);

        currentAccount = null;

        updateAccountButton();
        renderStories();

        toast("Đã đăng xuất");
    } else {
        authModal.classList.remove("hidden");
    }
});

/* =========================================
   AUTH TABS
========================================= */

$("closeAuth").addEventListener("click", () => {
    authModal.classList.add("hidden");
});

document.querySelectorAll(".auth-tabs button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".auth-tabs button")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        const tab = button.dataset.tab;

        loginForm.classList.toggle("hidden", tab !== "login");
        registerForm.classList.toggle("hidden", tab !== "register");

        authMessage.textContent = "";
    });
});

/* =========================================
   REGISTER
========================================= */

registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const username = registerForm.username.value.trim();
    const email = registerForm.email.value.trim().toLowerCase();
    const password = registerForm.password.value;

    authMessage.textContent = "";

    if (username.length < 3) {
        authMessage.textContent =
            "Tên tài khoản cần ít nhất 3 ký tự.";
        return;
    }

    if (password.length < 8) {
        authMessage.textContent =
            "Mật khẩu cần ít nhất 8 ký tự.";
        return;
    }

    const accounts = getAccounts();

    if (accounts.some(account =>
        account.email === email ||
        account.username.toLowerCase() === username.toLowerCase()
    )) {
        authMessage.textContent =
            "Email hoặc tên tài khoản đã tồn tại.";
        return;
    }

    try {
        const account = {
            id: createID(),
            username,
            email,
            passwordHash: await hashPassword(password),
            createdAt: Date.now()
        };

        accounts.push(account);

        saveAccounts(accounts);

        localStorage.setItem(SESSION_KEY, account.id);

        currentAccount = account;

        updateAccountButton();
        renderStories();

        authModal.classList.add("hidden");
        registerForm.reset();

        toast("Đăng ký thành công");
    } catch (error) {
        console.error(error);

        authMessage.textContent =
            "Không thể tạo tài khoản trên trình duyệt.";
    }
});

/* =========================================
   LOGIN
========================================= */

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = loginForm.email.value.trim().toLowerCase();
    const password = loginForm.password.value;

    authMessage.textContent = "";

    const account = getAccounts().find(
        item => item.email === email
    );

    if (!account) {
        authMessage.textContent =
            "Email hoặc mật khẩu không chính xác.";
        return;
    }

    try {
        const hash = await hashPassword(password);

        if (hash !== account.passwordHash) {
            authMessage.textContent =
                "Email hoặc mật khẩu không chính xác.";
            return;
        }

        localStorage.setItem(SESSION_KEY, account.id);

        currentAccount = account;

        updateAccountButton();
        renderStories();

        authModal.classList.add("hidden");
        loginForm.reset();

        toast("Đăng nhập thành công");
    } catch (error) {
        console.error(error);

        authMessage.textContent =
            "Không thể đăng nhập.";
    }
});

/* =========================================
   UPLOAD
========================================= */

$("openUpload").addEventListener("click", () => {
    if (!currentAccount) {
        authModal.classList.remove("hidden");
        toast("Đăng nhập để đăng Story");
        return;
    }

    uploadModal.classList.remove("hidden");
});

$("closeUpload").addEventListener("click", closeUpload);

function closeUpload() {
    uploadModal.classList.add("hidden");

    selectedFile = null;

    storyFile.value = "";
    storyCaption.value = "";

    previewBox.innerHTML = "";
    previewBox.classList.add("hidden");

    publishStory.disabled = true;
    publishStory.textContent = "Đăng Story";

    uploadStatus.textContent = "";

    revokeURL(previewURL);
    previewURL = null;
}

storyFile.addEventListener("change", () => {
    const file = storyFile.files[0];

    selectedFile = null;

    publishStory.disabled = true;

    previewBox.innerHTML = "";
    previewBox.classList.add("hidden");

    revokeURL(previewURL);
    previewURL = null;

    uploadStatus.textContent = "";

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
        uploadStatus.textContent = "File vượt quá 50MB.";
        storyFile.value = "";
        return;
    }

    const validImage = file.type.startsWith("image/");
    const validVideo = IMAGE_VIDEO_TYPES.includes(file.type);

    if (!validImage && !validVideo) {
        uploadStatus.textContent =
            "Chỉ hỗ trợ ảnh và video MP4, WEBM.";

        storyFile.value = "";
        return;
    }

    selectedFile = file;

    previewURL = URL.createObjectURL(file);

    const media = document.createElement(
        validVideo ? "video" : "img"
    );

    media.src = previewURL;

    if (validVideo) {
        media.controls = true;
        media.muted = true;
        media.playsInline = true;
    }

    previewBox.appendChild(media);
    previewBox.classList.remove("hidden");

    publishStory.disabled = false;
});

/* =========================================
   PUBLISH
========================================= */

publishStory.addEventListener("click", async () => {
    if (publishing) return;

    if (!currentAccount || !selectedFile) {
        toast("Bạn cần đăng nhập và chọn file.");
        return;
    }

    publishing = true;

    publishStory.disabled = true;
    publishStory.textContent = "Đang đăng...";

    try {
        const now = Date.now();

        const story = {
            id: createID(),
            userId: currentAccount.id,
            username: currentAccount.username,
            media: selectedFile,
            mediaType: selectedFile.type.startsWith("video/")
                ? "video"
                : "image",
            caption: storyCaption.value.trim(),
            createdAt: now,
            expiresAt: now + STORY_LIFETIME
        };

        await saveStory(story);

        await loadStories();
        renderStories();

        closeUpload();

        notifyChanged();

        toast("Đăng Story thành công");
    } catch (error) {
        console.error(error);

        uploadStatus.textContent =
            "Không thể lưu Story. Bộ nhớ có thể đã đầy.";
    } finally {
        publishing = false;

        publishStory.textContent = "Đăng Story";
        publishStory.disabled = !selectedFile;
    }
});

/* =========================================
   LOAD STORIES
========================================= */

async function loadStories() {
    const all = await getAllStories();
    const now = Date.now();

    stories = all.filter(
        story => safeStory(story) && story.expiresAt > now
    );

    const expired = all.filter(
        story => !safeStory(story) || story.expiresAt <= now
    );

    for (const story of expired) {
        if (story && story.id) {
            await deleteStory(story.id);
        }
    }

    stories.sort((a, b) => b.createdAt - a.createdAt);
}

/* =========================================
   STORY CARDS
========================================= */

function createStoryCard(story) {
    const card = document.createElement("div");
    card.className = "story-card";

    const media = document.createElement(
        story.mediaType === "video" ? "video" : "img"
    );

    media.src = createCardURL(story.media);

    if (story.mediaType === "video") {
        media.muted = true;
        media.playsInline = true;
        media.preload = "metadata";
    }

    const user = document.createElement("div");
    user.className = "story-user";
    user.textContent = story.username;

    const time = document.createElement("div");
    time.className = "story-time";
    time.textContent = formatTime(story.createdAt);

    user.appendChild(time);

    card.appendChild(media);
    card.appendChild(user);

    card.addEventListener("click", () => openStory(story));

    return card;
}

/* =========================================
   RENDER
========================================= */

function renderStories() {
    clearCardURLs();

    storyList.innerHTML = "";
    myStories.innerHTML = "";

    $("storyCount").textContent =
        stories.length + " bài đăng";

    if (!stories.length) {
        storyList.innerHTML = `
            <div class="empty-state">
                Chưa có Story nào.<br>
                Hãy đăng khoảnh khắc đầu tiên!
            </div>
        `;
    } else {
        stories.forEach(story => {
            storyList.appendChild(createStoryCard(story));
        });
    }

    const mine = stories.filter(
        story => currentAccount &&
        story.userId === currentAccount.id
    );

    if (!mine.length) {
        myStories.innerHTML = `
            <div class="empty-state">
                Bạn chưa đăng Story.
            </div>
        `;
        return;
    }

    mine.forEach(story => {
        const card = createStoryCard(story);

        const button = document.createElement("button");

        button.textContent = "Xóa Story";
        button.className = "primary-button";

        button.style.position = "absolute";
        button.style.bottom = "55px";
        button.style.left = "10px";
        button.style.zIndex = "5";
        button.style.padding = "8px 12px";
        button.style.fontSize = "11px";

        button.addEventListener("click", async event => {
            event.stopPropagation();

            if (!currentAccount ||
                story.userId !== currentAccount.id) {
                toast("Bạn không có quyền xóa Story này.");
                return;
            }

            if (!confirm("Bạn muốn xóa Story này?")) return;

            try {
                await deleteStory(story.id);

                await loadStories();
                renderStories();

                notifyChanged();

                toast("Đã xóa Story");
            } catch (error) {
                console.error(error);
                toast("Không thể xóa Story.");
            }
        });

        card.appendChild(button);

        myStories.appendChild(card);
    });
}

/* =========================================
   VIEWER PROGRESS
========================================= */

function stopViewerTimers() {
    clearTimeout(viewerTimer);
    clearInterval(viewerProgressTimer);

    viewerTimer = null;
    viewerProgressTimer = null;
}

function createProgressBars() {
    viewerProgress.innerHTML = "";

    viewerStories.forEach((story, index) => {
        const track = document.createElement("div");
        track.className = "progress-track";

        const fill = document.createElement("div");
        fill.className = "progress-fill";

        if (index < viewerIndex) {
            fill.style.width = "100%";
        }

        track.appendChild(fill);
        viewerProgress.appendChild(track);
    });
}

function startViewerProgress() {
    stopViewerTimers();

    viewerStartTime = Date.now();

    viewerDuration = viewerStories[viewerIndex].mediaType === "video"
        ? 15000
        : 5000;

    const fill = viewerProgress.children[viewerIndex]
        ?.querySelector(".progress-fill");

    if (!fill) return;

    fill.style.width = "0%";

    viewerProgressTimer = setInterval(() => {
        const elapsed = Date.now() - viewerStartTime;

        const percent = Math.min(
            100,
            elapsed / viewerDuration * 100
        );

        fill.style.width = percent + "%";
    }, 50);

    viewerTimer = setTimeout(() => {
        nextViewerStory();
    }, viewerDuration);
}

/* =========================================
   VIEWER
========================================= */

function clearViewerMedia() {
    viewerContent.innerHTML = "";

    revokeURL(viewerURL);
    viewerURL = null;
}

function openStory(story) {
    viewerStories = [...stories].sort(
        (a, b) => a.createdAt - b.createdAt
    );

    viewerIndex = viewerStories.findIndex(
        item => item.id === story.id
    );

    if (viewerIndex < 0) return;

    createProgressBars();

    showViewerStory();

    storyViewer.classList.remove("hidden");
}

function showViewerStory() {
    stopViewerTimers();
    clearViewerMedia();

    const story = viewerStories[viewerIndex];

    if (!story) {
        closeViewer();
        return;
    }

    viewerURL = URL.createObjectURL(story.media);

    const media = document.createElement(
        story.mediaType === "video" ? "video" : "img"
    );

    media.src = viewerURL;

    if (story.mediaType === "video") {
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
    }

    viewerContent.appendChild(media);

    viewerOwner.textContent = story.username;
    viewerCaption.textContent = story.caption || "";
    viewerTime.textContent = formatTime(story.createdAt);

    startViewerProgress();
}

function nextViewerStory() {
    if (viewerIndex < viewerStories.length - 1) {
        viewerIndex++;

        showViewerStory();
    } else {
        closeViewer();
    }
}

function previousViewerStory() {
    if (viewerIndex > 0) {
        viewerIndex--;

        showViewerStory();
    }
}

function closeViewer() {
    stopViewerTimers();

    storyViewer.classList.add("hidden");

    clearViewerMedia();

    viewerStories = [];
    viewerIndex = 0;
}

$("nextStory").addEventListener("click", nextViewerStory);
$("previousStory").addEventListener("click", previousViewerStory);
$("closeViewer").addEventListener("click", closeViewer);

/* =========================================
   TAP + SWIPE
========================================= */

let touchStartX = 0;
let touchStartY = 0;

viewerContent.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];

    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
}, { passive: true });

viewerContent.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];

    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
            nextViewerStory();
        } else {
            previousViewerStory();
        }

        return;
    }

    if (Math.abs(dx) < 20 && Math.abs(dy) < 20) {
        const rect = viewerContent.getBoundingClientRect();

        if (touch.clientX < rect.left + rect.width / 2) {
            previousViewerStory();
        } else {
            nextViewerStory();
        }
    }
}, { passive: true });

document.addEventListener("keydown", event => {
    if (storyViewer.classList.contains("hidden")) return;

    if (event.key === "ArrowRight") nextViewerStory();
    if (event.key === "ArrowLeft") previousViewerStory();
    if (event.key === "Escape") closeViewer();
});

/* =========================================
   CROSS-TAB UPDATE
========================================= */

function notifyChanged() {
    try {
        localStorage.setItem(
            UPDATE_KEY,
            Date.now().toString()
        );
    } catch (error) {
        console.warn(error);
    }
}

window.addEventListener("storage", event => {
    if (event.key === ACCOUNT_KEY ||
        event.key === SESSION_KEY) {
        loadSession();

        updateAccountButton();
        renderStories();
    }

    if (event.key === UPDATE_KEY) {
        refreshStories();
    }
});

async function refreshStories() {
    if (refreshing || !db) return;

    refreshing = true;

    try {
        await loadStories();

        renderStories();
    } catch (error) {
        console.error(error);
    } finally {
        refreshing = false;
    }
}

/* =========================================
   EXPIRATION
========================================= */

setInterval(async () => {
    if (!db || refreshing) return;

    await refreshStories();
}, 60000);

/* =========================================
   INIT
========================================= */

async function initStories() {
    try {
        db = await openDatabase();

        loadSession();

        updateAccountButton();

        await loadStories();

        renderStories();
    } catch (error) {
        console.error(error);

        storyList.innerHTML = `
            <div class="empty-state">
                Không thể mở bộ nhớ Stories.<br>
                Hãy kiểm tra trình duyệt hoặc thử tải lại.
            </div>
        `;
    }
}

initStories();
