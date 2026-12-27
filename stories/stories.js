
"use strict";

/* =========================
   STORIES + LOCAL DEMO AUTH
   COMPLETE VERSION
========================= */

const DB_NAME = "nglethlocStoriesDB";
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

let db = null;
let currentAccount = null;
let selectedFile = null;
let stories = [];
let viewerStories = [];
let viewerIndex = 0;

const $ = id => document.getElementById(id);

/* =========================
   MEDIA HELPERS
========================= */

const mediaURLCache = new WeakMap();

function getMediaType(file) {
    if (!file) return "image";

    const mime = (file.type || "").toLowerCase();
    const name = (file.name || "").toLowerCase();

    if (
        mime.startsWith("video/") ||
        /\.(mp4|mov|webm|m4v|3gp|ogv)$/i.test(name)
    ) {
        return "video";
    }

    return "image";
}

function getMediaURL(file) {
    if (!(file instanceof Blob)) {
        throw new Error("File Story không hợp lệ.");
    }

    let url = mediaURLCache.get(file);

    if (!url) {
        url = URL.createObjectURL(file);
        mediaURLCache.set(file, url);
    }

    return url;
}

function isValidMedia(file) {
    if (!file) return false;

    const mime = (file.type || "").toLowerCase();
    const name = (file.name || "").toLowerCase();

    return (
        mime.startsWith("image/") ||
        mime.startsWith("video/") ||
        /\.(jpg|jpeg|png|gif|webp|avif|bmp|mp4|mov|webm|m4v|3gp|ogv)$/i.test(name)
    );
}

function setStatus(message, isError = false) {
    const element = $("uploadStatus");

    if (!element) return;

    element.textContent = message;
    element.style.color = isError ? "#ff6b81" : "";
}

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
            reject(new Error("Database đang bị khóa bởi tab khác."));
        };
    });
}

function getAllStories() {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa khởi tạo."));
            return;
        }

        const transaction = db.transaction(STORE_NAME, "readonly");
        const request = transaction.objectStore(STORE_NAME).getAll();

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
            reject(new Error("Database chưa khởi tạo."));
            return;
        }

        const transaction = db.transaction(STORE_NAME, "readwrite");
        const request = transaction.objectStore(STORE_NAME).add(story);

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}

function deleteStory(id) {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa khởi tạo."));
            return;
        }

        const transaction = db.transaction(STORE_NAME, "readwrite");
        const request = transaction.objectStore(STORE_NAME).delete(id);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

async function clearUserStories(email) {
    const all = await getAllStories();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);

        all.filter(story => story.ownerEmail === email)
            .forEach(story => store.delete(story.id));

        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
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
        throw new Error(
            "Trình duyệt không hỗ trợ mã hóa. Hãy chạy bằng HTTPS hoặc localhost."
        );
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
    sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
            email: account.email,
            name: account.name
        })
    );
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

/* =========================
   REGISTER
========================= */

async function registerAccount(event) {
    event.preventDefault();

    const name = $("registerName").value.trim();
    const email = $("registerEmail").value.trim().toLowerCase();
    const password = $("registerPassword").value;
    const confirmPassword = $("confirmPassword").value;

    if (name.length < 2) {
        $("authMessage").textContent =
            "Tên hiển thị cần ít nhất 2 ký tự.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        $("authMessage").textContent =
            "Vui lòng nhập địa chỉ email hợp lệ.";
        return;
    }

    if (password.length < 8) {
        $("authMessage").textContent =
            "Mật khẩu cần ít nhất 8 ký tự.";
        return;
    }

    if (password !== confirmPassword) {
        $("authMessage").textContent =
            "Mật khẩu xác nhận không khớp.";
        return;
    }

    const accounts = getAccounts();

    if (accounts.some(account => account.email === email)) {
        $("authMessage").textContent =
            "Email này đã được đăng ký.";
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

        currentAccount = {
            name,
            email
        };

        saveSession(currentAccount);

        renderAccount();
        closeAuth();

        await loadStories();

    } catch (error) {
        console.error(error);

        $("authMessage").textContent =
            error.message || "Không thể tạo tài khoản.";
    }
}

/* =========================
   LOGIN
========================= */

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
            $("authMessage").textContent =
                "Email hoặc mật khẩu không đúng.";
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
        console.error(error);

        $("authMessage").textContent =
            error.message || "Không thể đăng nhập.";
    }
}

/* =========================
   LOGOUT
========================= */

async function logoutAccount() {
    currentAccount = null;
    removeSession();

    selectedFile = null;

    $("storyFile").value = "";
    $("previewBox").innerHTML = "";
    $("storyCaption").value = "";

    closeViewer();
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

        setStatus("Đăng nhập để đăng Story.");

        return;
    }

    try {
        const allStories = await getAllStories();

        stories = allStories.filter(story =>
            story.ownerEmail === currentAccount.email
        );

        renderStories();
        renderArchive();

        setStatus("");

    } catch (error) {
        console.error(error);

        setStatus("Không thể tải Stories.", true);
    }
}

function isActive(story) {
    return Date.now() - story.createdAt < STORY_LIFETIME;
}

/* =========================
   CHOOSE FILE
========================= */

function chooseFile() {
    if (!currentAccount) {
        openAuth();

        setStatus("Hãy đăng nhập trước khi đăng Story.");

        return;
    }

    $("storyFile").click();
}

/* =========================
   PREVIEW FILE
========================= */

function previewFile() {
    const file = $("storyFile").files[0];

    selectedFile = file || null;
    $("previewBox").innerHTML = "";

    if (!file) return;

    if (!isValidMedia(file)) {
        setStatus("Chỉ hỗ trợ hình ảnh và video.", true);

        selectedFile = null;

        return;
    }

    if (file.size > MAX_FILE_SIZE) {
        setStatus("File tối đa 50MB.", true);

        selectedFile = null;
        $("storyFile").value = "";

        return;
    }

    try {
        const type = getMediaType(file);
        let media;

        if (type === "video") {
            media = document.createElement("video");

            media.controls = true;
            media.muted = true;
            media.playsInline = true;
            media.preload = "metadata";

            media.setAttribute("playsinline", "");
            media.setAttribute("webkit-playsinline", "");
        } else {
            media = document.createElement("img");
            media.alt = "Story preview";
        }

        media.src = getMediaURL(file);

        $("previewBox").appendChild(media);

        setStatus("");

    } catch (error) {
        console.error(error);

        selectedFile = null;

        setStatus("Không thể xem trước file.", true);
    }
}

/* =========================
   PUBLISH STORY
========================= */

async function publishStory() {
    if (!currentAccount) {
        openAuth();

        setStatus("Bạn cần đăng nhập để đăng Story.");

        return;
    }

    if (!selectedFile) {
        setStatus("Vui lòng chọn hình ảnh hoặc video.", true);
        return;
    }

    if (!isValidMedia(selectedFile)) {
        setStatus("File không được hỗ trợ.", true);
        return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
        setStatus("File tối đa 50MB.", true);
        return;
    }

    const story = {
        ownerEmail: currentAccount.email,
        ownerName: currentAccount.name,

        file: selectedFile,

        type: getMediaType(selectedFile),

        caption: $("storyCaption").value.trim(),

        createdAt: Date.now()
    };

    try {
        await saveStory(story);

        selectedFile = null;

        $("storyFile").value = "";
        $("previewBox").innerHTML = "";
        $("storyCaption").value = "";

        setStatus("Đăng Story thành công!");

        await loadStories();

    } catch (error) {
        console.error(error);

        setStatus(
            "Không thể lưu Story. Có thể dung lượng trình duyệt đã đầy.",
            true
        );
    }
}

/* =========================
   CREATE MEDIA ELEMENT
========================= */

function createMedia(story, className = "") {
    let element;

    const type =
        story.type === "video" || getMediaType(story.file) === "video"
            ? "video"
            : "image";

    if (type === "video") {
        element = document.createElement("video");

        element.controls = true;
        element.autoplay = true;
        element.muted = true;
        element.playsInline = true;
        element.preload = "auto";

        element.setAttribute("playsinline", "");
        element.setAttribute("webkit-playsinline", "");

        element.addEventListener("error", () => {
            console.error(
                "Video Story không thể phát:",
                element.error
            );
        });

    } else {
        element = document.createElement("img");

        element.alt = "Story";
        element.loading = "lazy";
    }

    element.src = getMediaURL(story.file);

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

        const media = createMedia(story);

        ring.appendChild(media);

        const name = document.createElement("span");

        name.textContent = story.ownerName || currentAccount.name;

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

        media.addEventListener("click", event => {
            event.stopPropagation();

            openViewer(archived, archived.indexOf(story));
        });

        const info = document.createElement("div");

        info.className = "archive-info";

        const date = new Date(story.createdAt).toLocaleString("vi-VN");

        const caption = document.createElement("p");

        caption.textContent =
            story.caption || "Story không có nội dung.";

        const time = document.createElement("p");

        time.textContent = date +
            (isActive(story)
                ? " · Đang hoạt động"
                : " · Đã hết hạn");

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
            if (!confirm("Bạn có chắc muốn xóa Story này?")) {
                return;
            }

            try {
                await deleteStory(story.id);

                await loadStories();

            } catch (error) {
                console.error(error);

                alert("Không thể xóa Story.");
            }
        });

        actions.append(view, remove);

        info.append(caption, time, actions);

        card.append(media, info);

        container.appendChild(card);
    });
}

/* =========================
   CLEAR ARCHIVE
========================= */

async function clearArchive() {
    if (!currentAccount) {
        openAuth();
        return;
    }

    if (!confirm("Xóa toàn bộ Stories của tài khoản này?")) {
        return;
    }

    try {
        await clearUserStories(currentAccount.email);

        closeViewer();

        await loadStories();

        setStatus("Đã xóa toàn bộ Stories.");

    } catch (error) {
        console.error(error);

        setStatus("Không thể xóa kho Story.", true);
    }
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

    const container = $("viewerContent");

    container.innerHTML = "";

    const media = createMedia(story);

    container.appendChild(media);

    $("viewerCaption").textContent =
        story.caption || "";

    const progress = $("viewerProgress");

    const percentage =
        ((viewerIndex + 1) / viewerStories.length) * 100;

    progress.style.background =
        `linear-gradient(
            90deg,
            var(--purple) ${percentage}%,
            #383044 ${percentage}%
        )`;

    if (media.tagName === "VIDEO") {
        media.load();

        const playPromise = media.play();

        if (
            playPromise &&
            typeof playPromise.catch === "function"
        ) {
            playPromise.catch(error => {
                console.log(
                    "Video cần chạm nút Play:",
                    error.message
                );
            });
        }
    }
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

    viewerStories = [];
    viewerIndex = 0;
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

        setStatus("Không thể khởi tạo Stories.", true);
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
    if (event.target === $("authModal")) {
        closeAuth();
    }
});

$("storyViewer").addEventListener("click", event => {
    if (event.target === $("storyViewer")) {
        closeViewer();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAuth();
        closeViewer();
    }

    if ($("storyViewer").classList.contains("show")) {
        if (event.key === "ArrowRight") {
            nextStory();
        }

        if (event.key === "ArrowLeft") {
            previousStory();
        }
    }
});

/* =========================
   START
========================= */

initStories();
