
"use strict";

/* =========================
   STORIES + LOCAL DEMO AUTH
========================= */

const DB_NAME = "nglethlocStoriesDB";
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;

let db;
let currentAccount = null;
let selectedFile = null;
let stories = [];
let viewerStories = [];
let viewerIndex = 0;

const $ = id => document.getElementById(id);

/* =========================
   DATABASE
========================= */

function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onupgradeneeded = event => {
            const database = event.target.result;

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

function getAllStories() {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readonly");
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();

        request.onsuccess = () => resolve(request.result || []);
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
        const request = transaction.objectStore(STORE_NAME).delete(id);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

function clearUserStories(email) {
    return new Promise(async (resolve, reject) => {
        try {
            const all = await getAllStories();

            const transaction = db.transaction(STORE_NAME, "readwrite");
            const store = transaction.objectStore(STORE_NAME);

            all.filter(story => story.ownerEmail === email)
               .forEach(story => store.delete(story.id));

            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
        } catch (error) {
            reject(error);
        }
    });
}

/* =========================
   AUTH STORAGE
========================= */

function getAccounts() {
    try {
        return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || [];
    } catch {
        return [];
    }
}

function saveAccounts(accounts) {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

async function hashPassword(password) {
    if (!crypto.subtle) {
        throw new Error("Trình duyệt không hỗ trợ mã hóa. Hãy chạy bằng HTTPS hoặc localhost.");
    }

    const data = new TextEncoder().encode(password);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

function getSession() {
    try {
        return JSON.parse(sessionStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

function saveSession(account) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        email: account.email,
        name: account.name
    }));
}

function removeSession() {
    sessionStorage.removeItem(SESSION_KEY);
}

/* =========================
   AUTH UI
========================= */

function openAuth() {
    $("authModal").classList.add("show");
    $("authMessage").textContent = "";
    renderAccount();
}

function closeAuth() {
    $("authModal").classList.remove("show");
}

function showAuthTab(tab) {
    $("loginForm").hidden = tab !== "login";
    $("registerForm").hidden = tab !== "register";

    document.querySelectorAll(".auth-tab").forEach(button => {
        button.classList.toggle("active", button.dataset.tab === tab);
    });

    $("authMessage").textContent = "";
}

function renderAccount() {
    const loggedIn = Boolean(currentAccount);

    $("authForms").hidden = loggedIn;
    $("accountPanel").hidden = !loggedIn;

    $("accountLabel").textContent = loggedIn
        ? currentAccount.name
        : "Đăng nhập";

    if (loggedIn) {
        $("profileName").textContent = currentAccount.name;
        $("profileEmail").textContent = currentAccount.email;
    }
}

async function registerAccount(event) {
    event.preventDefault();

    const name = $("registerName").value.trim();
    const email = $("registerEmail").value.trim().toLowerCase();
    const password = $("registerPassword").value;
    const confirm = $("confirmPassword").value;

    if (name.length < 2) {
        $("authMessage").textContent = "Tên hiển thị cần ít nhất 2 ký tự.";
        return;
    }

    if (password.length < 8) {
        $("authMessage").textContent = "Mật khẩu cần ít nhất 8 ký tự.";
        return;
    }

    if (password !== confirm) {
        $("authMessage").textContent = "Mật khẩu xác nhận không khớp.";
        return;
    }

    const accounts = getAccounts();

    if (accounts.some(account => account.email === email)) {
        $("authMessage").textContent = "Email này đã được đăng ký.";
        return;
    }

    try {
        const passwordHash = await hashPassword(password);

        accounts.push({
            name,
            email,
            passwordHash,
            createdAt: Date.now()
        });

        saveAccounts(accounts);

        currentAccount = { name, email };
        saveSession(currentAccount);

        renderAccount();
        closeAuth();
        await loadStories();

    } catch (error) {
        $("authMessage").textContent = error.message;
    }
}

async function loginAccount(event) {
    event.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    try {
        const passwordHash = await hashPassword(password);
        const account = getAccounts().find(item =>
            item.email === email &&
            item.passwordHash === passwordHash
        );

        if (!account) {
            $("authMessage").textContent = "Email hoặc mật khẩu không đúng.";
            return;
        }

        currentAccount = {
            name: account.name,
            email: account.email
        };

        saveSession(currentAccount);
        renderAccount();
        closeAuth();
        await loadStories();

    } catch (error) {
        $("authMessage").textContent = error.message;
    }
}

async function logoutAccount() {
    currentAccount = null;
    removeSession();

    selectedFile = null;
    $("storyFile").value = "";
    $("previewBox").innerHTML = "";
    $("storyCaption").value = "";

    renderAccount();
    await loadStories();
    closeAuth();
}

/* =========================
   STORY LOADING
========================= */

async function loadStories() {
    if (!db) return;

    if (!currentAccount) {
        stories = [];
        renderStories();
        renderArchive();

        $("uploadStatus").textContent = "Đăng nhập để đăng Story.";
        return;
    }

    const allStories = await getAllStories();

    stories = allStories.filter(story =>
        story.ownerEmail === currentAccount.email
    );

    renderStories();
    renderArchive();

    $("uploadStatus").textContent = "";
}

function isActive(story) {
    return Date.now() - story.createdAt < STORY_LIFETIME;
}

/* =========================
   STORY PREVIEW
========================= */

function chooseFile() {
    if (!currentAccount) {
        openAuth();
        $("uploadStatus").textContent = "Hãy đăng nhập trước khi đăng Story.";
        return;
    }

    $("storyFile").click();
}

function previewFile() {
    const file = $("storyFile").files[0];

    selectedFile = file || null;
    $("previewBox").innerHTML = "";

    if (!file) return;

    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {
        $("uploadStatus").textContent = "Chỉ hỗ trợ hình ảnh và video.";
        selectedFile = null;
        return;
    }

    if (file.size > 50 * 1024 * 1024) {
        $("uploadStatus").textContent = "File tối đa 50MB.";
        selectedFile = null;
        $("storyFile").value = "";
        return;
    }

    const url = URL.createObjectURL(file);
    let media;

    if (file.type.startsWith("video/")) {
        media = document.createElement("video");
        media.controls = true;
    } else {
        media = document.createElement("img");
        media.alt = "Story preview";
    }

    media.src = url;
    $("previewBox").appendChild(media);

    $("uploadStatus").textContent = "";
}

/* =========================
   PUBLISH STORY
========================= */

async function publishStory() {
    if (!currentAccount) {
        openAuth();
        $("uploadStatus").textContent = "Bạn cần đăng nhập để đăng Story.";
        return;
    }

    if (!selectedFile) {
        $("uploadStatus").textContent = "Vui lòng chọn hình ảnh hoặc video.";
        return;
    }

    const story = {
        ownerEmail: currentAccount.email,
        ownerName: currentAccount.name,
        file: selectedFile,
        type: selectedFile.type.startsWith("video/")
            ? "video"
            : "image",
        caption: $("storyCaption").value.trim(),
        createdAt: Date.now()
    };

    try {
        await saveStory(story);

        selectedFile = null;
        $("storyFile").value = "";
        $("previewBox").innerHTML = "";
        $("storyCaption").value = "";

        $("uploadStatus").textContent = "Đăng Story thành công!";

        await loadStories();

    } catch (error) {
        console.error(error);
        $("uploadStatus").textContent =
            "Không thể lưu Story. Có thể dung lượng trình duyệt đã đầy.";
    }
}

/* =========================
   MEDIA ELEMENT
========================= */

function createMedia(story, className = "") {
    let element;

    if (story.type === "video") {
        element = document.createElement("video");
        element.muted = true;
    } else {
        element = document.createElement("img");
        element.alt = "Story";
    }

    element.src = URL.createObjectURL(story.file);

    if (className) {
        element.className = className;
    }

    return element;
}

/* =========================
   ACTIVE STORIES
========================= */

function renderStories() {
    const container = $("storyList");
    container.innerHTML = "";

    if (!currentAccount) {
        container.innerHTML =
            '<p class="empty-text">Đăng nhập để xem Stories.</p>';
        return;
    }

    const activeStories = stories
        .filter(isActive)
        .sort((a, b) => b.createdAt - a.createdAt);

    if (!activeStories.length) {
        container.innerHTML =
            '<p class="empty-text">Chưa có Story nào. Hãy đăng Story đầu tiên!</p>';
        return;
    }

    activeStories.forEach((story, index) => {
        const item = document.createElement("div");
        item.className = "story-item";

        const ring = document.createElement("div");
        ring.className = "story-ring";

        ring.appendChild(createMedia(story));

        const name = document.createElement("span");
        name.textContent = currentAccount.name;

        item.append(ring, name);

        item.addEventListener("click", () => {
            openViewer(activeStories, index);
        });

        container.appendChild(item);
    });
}

/* =========================
   ARCHIVE
========================= */

function renderArchive() {
    const container = $("archiveList");
    container.innerHTML = "";

    if (!currentAccount) {
        container.innerHTML =
            '<p class="empty-text">Đăng nhập để xem kho lưu trữ.</p>';
        return;
    }

    const archived = [...stories]
        .sort((a, b) => b.createdAt - a.createdAt);

    if (!archived.length) {
        container.innerHTML =
            '<p class="empty-text">Kho lưu trữ đang trống.</p>';
        return;
    }

    archived.forEach(story => {
        const card = document.createElement("article");
        card.className = "archive-card";

        const media = createMedia(story, "archive-media");

        media.addEventListener("click", () => {
            openViewer(archived, archived.indexOf(story));
        });

        const info = document.createElement("div");
        info.className = "archive-info";

        const date = new Date(story.createdAt).toLocaleString("vi-VN");

        const caption = document.createElement("p");
        caption.textContent = story.caption || "Story không có nội dung.";

        const time = document.createElement("p");
        time.textContent = date + (isActive(story) ? " · Đang hoạt động" : " · Đã hết hạn");

        const actions = document.createElement("div");
        actions.className = "archive-actions";

        const view = document.createElement("button");
        view.textContent = "Xem";
        view.addEventListener("click", () => {
            openViewer(archived, archived.indexOf(story));
        });

        const remove = document.createElement("button");
        remove.textContent = "Xóa";
        remove.className = "delete-button";

        remove.addEventListener("click", async () => {
            if (!confirm("Bạn có chắc muốn xóa Story này?")) return;

            await deleteStory(story.id);
            await loadStories();
        });

        actions.append(view, remove);
        info.append(caption, time, actions);
        card.append(media, info);
        container.appendChild(card);
    });
}

async function clearArchive() {
    if (!currentAccount) {
        openAuth();
        return;
    }

    if (!confirm("Xóa toàn bộ Stories của tài khoản này?")) return;

    await clearUserStories(currentAccount.email);
    await loadStories();
}

/* =========================
   STORY VIEWER
========================= */

function openViewer(list, index) {
    viewerStories = list;
    viewerIndex = index;

    renderViewer();

    $("storyViewer").classList.add("show");
}

function renderViewer() {
    const story = viewerStories[viewerIndex];

    if (!story) return;

    $("viewerContent").innerHTML = "";
    $("viewerContent").appendChild(createMedia(story));

    $("viewerCaption").textContent = story.caption || "";

    const progress = $("viewerProgress");
    progress.style.background =
        `linear-gradient(90deg, var(--purple) ${((viewerIndex + 1) / viewerStories.length) * 100}%, #383044 0%)`;
}

function nextStory() {
    if (viewerIndex < viewerStories.length - 1) {
        viewerIndex++;
        renderViewer();
    } else {
        closeViewer();
    }
}

function previousStory() {
    if (viewerIndex > 0) {
        viewerIndex--;
        renderViewer();
    }
}

function closeViewer() {
    $("storyViewer").classList.remove("show");
    $("viewerContent").innerHTML = "";
}

/* =========================
   INITIALIZATION
========================= */

async function initStories() {
    try {
        await openDatabase();

        const session = getSession();

        if (session) {
            const account = getAccounts().find(item =>
                item.email === session.email
            );

            if (account) {
                currentAccount = {
                    name: account.name,
                    email: account.email
                };
            } else {
                removeSession();
            }
        }

        renderAccount();
        await loadStories();

    } catch (error) {
        console.error(error);
        $("uploadStatus").textContent = "Không thể khởi tạo Stories.";
    }
}

/* =========================
   EVENTS
========================= */

$("accountButton").addEventListener("click", openAuth);
$("closeAuth").addEventListener("click", closeAuth);

$("loginForm").addEventListener("submit", loginAccount);
$("registerForm").addEventListener("submit", registerAccount);

$("logoutButton").addEventListener("click", logoutAccount);

document.querySelectorAll(".auth-tab").forEach(button => {
    button.addEventListener("click", () => {
        showAuthTab(button.dataset.tab);
    });
});

$("chooseFile").addEventListener("click", chooseFile);
$("storyFile").addEventListener("change", previewFile);
$("publishStory").addEventListener("click", publishStory);

$("clearArchive").addEventListener("click", clearArchive);

$("closeViewer").addEventListener("click", closeViewer);
$("nextStory").addEventListener("click", nextStory);
$("previousStory").addEventListener("click", previousStory);

$("authModal").addEventListener("click", event => {
    if (event.target === $("authModal")) closeAuth();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAuth();
        closeViewer();
    }

    if ($("storyViewer").classList.contains("show")) {
        if (event.key === "ArrowRight") nextStory();
        if (event.key === "ArrowLeft") previousStory();
    }
});

initStories();
