
"use strict";

/* =========================================
   STORIES COMMUNITY - GITHUB PAGES
   LOCAL BROWSER STORAGE
   No Firebase / No Backend
========================================= */

const DB_NAME = "nglethlocStoriesDB";
const DB_VERSION = 1;
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";
const UPDATE_KEY = "nglethlocStoriesUpdate";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

/* =========================================
   STATE
========================================= */

let db = null;
let currentAccount = null;
let stories = [];

let selectedFile = null;
let previewURL = null;

let viewerStories = [];
let viewerIndex = 0;
let viewerURL = null;

let cardURLs = [];
let loadingStories = false;
let publishInProgress = false;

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

/* =========================================
   UTILITIES
========================================= */

function toast(message) {
    const el = $("toast");

    if (!el) return;

    el.textContent = message;
    el.classList.add("show");

    clearTimeout(el._toastTimer);

    el._toastTimer = setTimeout(() => {
        el.classList.remove("show");
    }, 2500);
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
        const accounts = JSON.parse(
            localStorage.getItem(ACCOUNT_KEY) || "[]"
        );

        return Array.isArray(accounts) ? accounts : [];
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

function createID() {
    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return Date.now().toString(36) +
        Math.random().toString(36).slice(2);
}

async function hashPassword(password) {
    if (!crypto.subtle) {
        throw new Error("Crypto API không khả dụng.");
    }

    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest(
        "SHA-256",
        data
    );

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

function revokeURL(url) {
    if (url) {
        URL.revokeObjectURL(url);
    }
}

function clearCardURLs() {
    cardURLs.forEach(revokeURL);
    cardURLs = [];
}

function createMediaURL(blob) {
    const url = URL.createObjectURL(blob);

    cardURLs.push(url);

    return url;
}

function isStoryValid(story) {
    return story &&
        story.id &&
        story.userId &&
        story.media &&
        story.createdAt &&
        story.expiresAt;
}

/* =========================================
   INDEXEDDB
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

        request.onerror = () => {
            reject(request.error);
        };

        request.onblocked = () => {
            console.warn("IndexedDB đang bị chặn.");
        };
    });
}

function getAllStories() {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa mở."));
            return;
        }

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

        request.onerror = () => {
            reject(request.error);
        };
    });
}

function saveStory(story) {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa mở."));
            return;
        }

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction
            .objectStore(STORE_NAME)
            .put(story);

        transaction.oncomplete = () => {
            resolve();
        };

        transaction.onerror = () => {
            reject(transaction.error);
        };

        transaction.onabort = () => {
            reject(transaction.error);
        };
    });
}

function deleteStory(id) {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa mở."));
            return;
        }

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        transaction
            .objectStore(STORE_NAME)
            .delete(id);

        transaction.oncomplete = () => {
            resolve();
        };

        transaction.onerror = () => {
            reject(transaction.error);
        };

        transaction.onabort = () => {
            reject(transaction.error);
        };
    });
}

/* =========================================
   CROSS-TAB UPDATE
========================================= */

function notifyStoriesChanged() {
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
    if (
        event.key === ACCOUNT_KEY ||
        event.key === SESSION_KEY
    ) {
        loadSession();
        updateAccountButton();
        renderStories();
    }

    if (event.key === UPDATE_KEY) {
        refreshStories();
    }
});

async function refreshStories() {
    try {
        await loadStories();
        renderStories();
    } catch (error) {
        console.error(error);
    }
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

    const accounts = getAccounts();

    currentAccount = accounts.find(
        account => account.id === session
    ) || null;

    if (!currentAccount) {
        localStorage.removeItem(SESSION_KEY);
    }
}

function updateAccountButton() {
    if (!accountButton) return;

    if (currentAccount) {
        accountButton.textContent =
            currentAccount.username + " · Đăng xuất";
    } else {
        accountButton.textContent = "Đăng nhập";
    }
}

accountButton.addEventListener("click", () => {
    if (currentAccount) {
        if (confirm("Bạn muốn đăng xuất?")) {
            localStorage.removeItem(SESSION_KEY);

            currentAccount = null;

            updateAccountButton();
            renderStories();

            toast("Đã đăng xuất");
        }
    } else {
        authModal.classList.remove("hidden");
    }
});

/* =========================================
   AUTH MODAL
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

        loginForm.classList.toggle(
            "hidden",
            tab !== "login"
        );

        registerForm.classList.toggle(
            "hidden",
            tab !== "register"
        );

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
            "Tên tài khoản cần tối thiểu 3 ký tự.";
        return;
    }

    if (password.length < 8) {
        authMessage.textContent =
            "Mật khẩu cần tối thiểu 8 ký tự.";
        return;
    }

    const accounts = getAccounts();

    const exists = accounts.some(account =>
        account.email === email ||
        account.username.toLowerCase() === username.toLowerCase()
    );

    if (exists) {
        authMessage.textContent =
            "Email hoặc tên tài khoản đã tồn tại.";
        return;
    }

    try {
        const passwordHash = await hashPassword(password);

        const account = {
            id: createID(),
            username,
            email,
            passwordHash,
            createdAt: Date.now()
        };

        accounts.push(account);

        saveAccounts(accounts);

        localStorage.setItem(
            SESSION_KEY,
            account.id
        );

        currentAccount = account;

        updateAccountButton();
        renderStories();

        authModal.classList.add("hidden");

        registerForm.reset();

        toast("Đăng ký thành công");
    } catch (error) {
        console.error(error);

        authMessage.textContent =
            "Không thể tạo tài khoản trên trình duyệt này.";
    }
});

/* =========================================
   LOGIN
========================================= */

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    authMessage.textContent = "";

    const email = loginForm.email.value.trim().toLowerCase();
    const password = loginForm.password.value;

    const accounts = getAccounts();

    const account = accounts.find(
        item => item.email === email
    );

    if (!account) {
        authMessage.textContent =
            "Email hoặc mật khẩu không chính xác.";
        return;
    }

    try {
        const passwordHash = await hashPassword(password);

        if (account.passwordHash !== passwordHash) {
            authMessage.textContent =
                "Email hoặc mật khẩu không chính xác.";
            return;
        }

        localStorage.setItem(
            SESSION_KEY,
            account.id
        );

        currentAccount = account;

        updateAccountButton();
        renderStories();

        authModal.classList.add("hidden");

        loginForm.reset();

        toast("Đăng nhập thành công");
    } catch (error) {
        console.error(error);

        authMessage.textContent =
            "Không thể đăng nhập trên trình duyệt này.";
    }
});

/* =========================================
   UPLOAD MODAL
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

    publishInProgress = false;

    revokeURL(previewURL);
    previewURL = null;
}

/* =========================================
   FILE PREVIEW
========================================= */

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
        uploadStatus.textContent =
            "File quá lớn. Giới hạn 50MB.";

        storyFile.value = "";

        return;
    }

    const validImage = file.type.startsWith("image/");

    const validVideo = [
        "video/mp4",
        "video/webm"
    ].includes(file.type);

    if (!validImage && !validVideo) {
        uploadStatus.textContent =
            "Chỉ hỗ trợ ảnh hoặc video MP4, WEBM.";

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
        media.playsInline = true;
        media.muted = true;
    }

    previewBox.appendChild(media);

    previewBox.classList.remove("hidden");

    publishStory.disabled = false;
});

/* =========================================
   PUBLISH STORY
========================================= */

publishStory.addEventListener("click", async () => {
    if (publishInProgress) return;

    if (!currentAccount || !selectedFile) {
        toast("Bạn cần đăng nhập và chọn file.");
        return;
    }

    publishInProgress = true;

    publishStory.disabled = true;
    publishStory.textContent = "Đang đăng...";

    uploadStatus.textContent = "";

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

        notifyStoriesChanged();

        toast("Đăng Story thành công");
    } catch (error) {
        console.error(error);

        uploadStatus.textContent =
            "Không thể lưu Story. Bộ nhớ trình duyệt có thể đã đầy.";
    } finally {
        publishInProgress = false;

        publishStory.textContent = "Đăng Story";

        publishStory.disabled = !selectedFile;
    }
});

/* =========================================
   LOAD STORIES + EXPIRATION
========================================= */

async function loadStories() {
    const allStories = await getAllStories();

    const now = Date.now();

    stories = allStories.filter(
        story => isStoryValid(story) &&
        story.expiresAt > now
    );

    const expired = allStories.filter(
        story => !isStoryValid(story) ||
        story.expiresAt <= now
    );

    for (const story of expired) {
        if (story && story.id) {
            await deleteStory(story.id);
        }
    }

    stories.sort(
        (a, b) => b.createdAt - a.createdAt
    );
}

/* =========================================
   CREATE STORY CARD
========================================= */

function createStoryCard(story) {
    const card = document.createElement("div");

    card.className = "story-card";

    const media = document.createElement(
        story.mediaType === "video" ? "video" : "img"
    );

    media.src = createMediaURL(story.media);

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

    card.addEventListener("click", () => {
        openStory(story);
    });

    return card;
}

/* =========================================
   RENDER STORY LIST
========================================= */

function renderStories() {
    clearCardURLs();

    storyList.innerHTML = "";
    myStories.innerHTML = "";

    $("storyCount").textContent =
        stories.length + " bài đăng";

    if (stories.length === 0) {
        storyList.innerHTML = `
            <div class="empty-state">
                Chưa có Story nào.<br>
                Hãy đăng khoảnh khắc đầu tiên!
            </div>
        `;
    } else {
        stories.forEach(story => {
            storyList.appendChild(
                createStoryCard(story)
            );
        });
    }

    const mine = stories.filter(
        story => currentAccount &&
        story.userId === currentAccount.id
    );

    if (mine.length === 0) {
        myStories.innerHTML = `
            <div class="empty-state">
                Bạn chưa đăng Story.
            </div>
        `;
    } else {
        mine.forEach(story => {
            const card = createStoryCard(story);

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Xóa Story";
            deleteButton.className = "primary-button";

            deleteButton.style.position = "absolute";
            deleteButton.style.bottom = "55px";
            deleteButton.style.left = "10px";
            deleteButton.style.zIndex = "5";
            deleteButton.style.padding = "8px 12px";
            deleteButton.style.fontSize = "11px";

            deleteButton.addEventListener("click", async event => {
                event.stopPropagation();

                if (!currentAccount ||
                    story.userId !== currentAccount.id) {
                    toast("Bạn không có quyền xóa Story này.");
                    return;
                }

                if (!confirm("Xóa Story này?")) return;

                try {
                    await deleteStory(story.id);

                    await loadStories();

                    renderStories();

                    notifyStoriesChanged();

                    toast("Đã xóa Story");
                } catch (error) {
                    console.error(error);

                    toast("Không thể xóa Story.");
                }
            });

            card.appendChild(deleteButton);

            myStories.appendChild(card);
        });
    }
}

/* =========================================
   STORY VIEWER
   ALL ACCOUNTS - CHRONOLOGICAL
========================================= */

function clearViewerMedia() {
    if (viewerContent) {
        viewerContent.innerHTML = "";
    }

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

    showViewerStory();

    storyViewer.classList.remove("hidden");
}

function showViewerStory() {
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

    viewerProgress.textContent =
        (viewerIndex + 1) + " / " + viewerStories.length;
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
    storyViewer.classList.add("hidden");

    clearViewerMedia();

    viewerStories = [];
    viewerIndex = 0;
}

$("nextStory").addEventListener("click", nextViewerStory);

$("previousStory").addEventListener("click", previousViewerStory);

$("closeViewer").addEventListener("click", closeViewer);

/* =========================================
   KEYBOARD VIEWER CONTROLS
========================================= */

document.addEventListener("keydown", event => {
    if (storyViewer.classList.contains("hidden")) return;

    if (event.key === "ArrowRight") {
        nextViewerStory();
    }

    if (event.key === "ArrowLeft") {
        previousViewerStory();
    }

    if (event.key === "Escape") {
        closeViewer();
    }
});

/* =========================================
   AUTO EXPIRATION CHECK
========================================= */

setInterval(async () => {
    if (!db || loadingStories) return;

    try {
        await loadStories();

        renderStories();
    } catch (error) {
        console.error(error);
    }
}, 60 * 1000);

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
                Trình duyệt không hỗ trợ IndexedDB
                hoặc không thể mở bộ nhớ Stories.
            </div>
        `;
    }
}

initStories();
