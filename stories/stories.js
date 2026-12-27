"use strict";

/* =========================================
   STORIES COMMUNITY - GITHUB PAGES
   Local browser storage only
========================================= */

const DB_NAME = "nglethlocStoriesDB";
const DB_VERSION = 1;
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

let db;
let currentAccount = null;
let stories = [];
let selectedFile = null;
let previewURL = null;

let viewerStories = [];
let viewerIndex = 0;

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

    el.textContent = message;
    el.classList.add("show");

    setTimeout(() => {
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
        return JSON.parse(
            localStorage.getItem(ACCOUNT_KEY) || "[]"
        );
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
    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest(
        "SHA-256",
        data
    );

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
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
            }
        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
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

        request.onerror = () => {
            reject(request.error);
        };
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

        transaction.onerror = () => {
            reject(transaction.error);
        };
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

        transaction.onerror = () => {
            reject(transaction.error);
        };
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

    const accounts = getAccounts();

    currentAccount = accounts.find(
        account => account.id === session
    ) || null;
}

function updateAccountButton() {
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
            id: crypto.randomUUID(),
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
    } catch {
        authMessage.textContent =
            "Không thể tạo tài khoản trên trình duyệt này.";
    }
});

/* =========================================
   LOGIN
========================================= */

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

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

    uploadStatus.textContent = "";

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }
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

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }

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

    uploadStatus.textContent = "";
});

/* =========================================
   PUBLISH STORY
========================================= */

publishStory.addEventListener("click", async () => {
    if (!currentAccount || !selectedFile) {
        toast("Bạn cần đăng nhập và chọn file.");
        return;
    }

    publishStory.disabled = true;

    publishStory.textContent = "Đang đăng...";

    try {
        const story = {
            id: crypto.randomUUID(),
            userId: currentAccount.id,
            username: currentAccount.username,
            media: selectedFile,
            mediaType: selectedFile.type.startsWith("video/")
                ? "video"
                : "image",
            caption: storyCaption.value.trim(),
            createdAt: Date.now(),
            expiresAt: Date.now() + STORY_LIFETIME
        };

        await saveStory(story);

        await loadStories();

        renderStories();

        closeUpload();

        toast("Đăng Story thành công");
    } catch (error) {
        console.error(error);

        uploadStatus.textContent =
            "Không thể lưu Story. Bộ nhớ trình duyệt có thể đã đầy.";
    } finally {
        publishStory.disabled = !selectedFile;

        publishStory.textContent = "Đăng Story";
    }
});

/* =========================================
   LOAD STORIES + EXPIRATION
========================================= */

async function loadStories() {
    const allStories = await getAllStories();

    const now = Date.now();

    stories = allStories.filter(
        story => story.expiresAt > now
    );

    const expired = allStories.filter(
        story => story.expiresAt <= now
    );

    for (const story of expired) {
        await deleteStory(story.id);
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

    media.src = URL.createObjectURL(story.media);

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

                if (!confirm("Xóa Story này?")) return;

                await deleteStory(story.id);

                await loadStories();

                renderStories();

                toast("Đã xóa Story");
            });

            card.appendChild(deleteButton);

            myStories.appendChild(card);
        });
    }
}

/* =========================================
   STORY VIEWER
========================================= */

function openStory(story) {
    viewerStories = stories.filter(
        item => item.userId === story.userId
    );

    viewerStories.sort(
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
    const story = viewerStories[viewerIndex];

    if (!story) return;

    viewerContent.innerHTML = "";

    const media = document.createElement(
        story.mediaType === "video" ? "video" : "img"
    );

    media.src = URL.createObjectURL(story.media);

    if (story.mediaType === "video") {
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
    }

    viewerContent.appendChild(media);

    viewerOwner.textContent = story.username;

    viewerCaption.textContent = story.caption;

    viewerProgress.textContent =
        (viewerIndex + 1) + " / " + viewerStories.length;
}

$("nextStory").addEventListener("click", () => {
    if (viewerIndex < viewerStories.length - 1) {
        viewerIndex++;
        showViewerStory();
    } else {
        storyViewer.classList.add("hidden");
    }
});

$("previousStory").addEventListener("click", () => {
    if (viewerIndex > 0) {
        viewerIndex--;
        showViewerStory();
    }
});

$("closeViewer").addEventListener("click", () => {
    storyViewer.classList.add("hidden");

    viewerContent.innerHTML = "";
});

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