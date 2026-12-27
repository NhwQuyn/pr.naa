
"use strict";

/* =========================================
   LIFE HUB STORIES COMMUNITY
   GitHub Pages
   IndexedDB + localStorage
   Persistent Local Accounts & Sessions
========================================= */

const DB_NAME = "nglethlocStoriesDB";
const DB_VERSION = 2;
const STORE_NAME = "stories";

const ACCOUNT_KEY = "nglethlocLocalAccounts";
const SESSION_KEY = "nglethlocStorySession";
const UPDATE_KEY = "nglethlocStoriesUpdate";

const STORY_LIFETIME = 24 * 60 * 60 * 1000;
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const VIDEO_TYPES = [
    "video/mp4",
    "video/webm"
];

/* =========================================
   GLOBAL STATE
========================================= */

let db = null;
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
let initialized = false;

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
    }, 2800);
}

function createID() {
    if (window.crypto?.randomUUID) {
        return crypto.randomUUID();
    }

    return (
        Date.now().toString(36) +
        Math.random().toString(36).slice(2)
    );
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

function revokeURL(url) {
    if (url) {
        URL.revokeObjectURL(url);
    }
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
    return !!(
        story &&
        story.id &&
        story.userId &&
        story.media &&
        story.createdAt &&
        story.expiresAt
    );
}

function showModal(modal) {
    if (modal) {
        modal.classList.remove("hidden");
    }
}

function hideModal(modal) {
    if (modal) {
        modal.classList.add("hidden");
    }
}

function setMessage(element, message) {
    if (element) {
        element.textContent = message;
    }
}

function getFormValue(form, name) {
    const field = form?.querySelector(`[name="${name}"]`);
    return field ? field.value : "";
}

function setButtonLoading(button, loading, normalText) {
    if (!button) return;

    button.disabled = loading;
    button.textContent = loading
        ? "Đang xử lý..."
        : normalText;
}

/* =========================================
   ACCOUNT STORAGE
========================================= */

function getAccounts() {
    try {
        const raw = localStorage.getItem(ACCOUNT_KEY);

        if (!raw) return [];

        const data = JSON.parse(raw);

        if (!Array.isArray(data)) return [];

        return data.filter(account => {
            return (
                account &&
                account.id &&
                account.username &&
                account.email &&
                account.passwordHash
            );
        });

    } catch (error) {
        console.error("ACCOUNT READ ERROR:", error);
        return [];
    }
}

function saveAccounts(accounts) {
    try {
        localStorage.setItem(
            ACCOUNT_KEY,
            JSON.stringify(accounts)
        );

        // Xác nhận dữ liệu đã được lưu
        const saved = localStorage.getItem(ACCOUNT_KEY);

        if (!saved) return false;

        const check = JSON.parse(saved);

        return (
            Array.isArray(check) &&
            check.length === accounts.length
        );

    } catch (error) {
        console.error("ACCOUNT SAVE ERROR:", error);
        return false;
    }
}

/* =========================================
   PASSWORD HASH
========================================= */

async function hashPassword(password) {
    if (!window.crypto || !crypto.subtle) {
        throw new Error(
            "CRYPTO_UNAVAILABLE"
        );
    }

    const buffer = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(password)
    );

    return Array.from(new Uint8Array(buffer))
        .map(value => value.toString(16).padStart(2, "0"))
        .join("");
}

/* =========================================
   ACCOUNT SESSION
========================================= */

function saveSession(account) {
    if (!account || !account.id) {
        throw new Error("ACCOUNT_INVALID");
    }

    try {
        localStorage.setItem(
            SESSION_KEY,
            account.id
        );

        currentAccount = account;

        updateAccountButton();

        return true;

    } catch (error) {
        currentAccount = null;
        updateAccountButton();

        console.error("SESSION SAVE ERROR:", error);

        throw new Error("SESSION_SAVE_FAILED");
    }
}

function loadSession() {
    try {
        const savedSession = localStorage.getItem(
            SESSION_KEY
        );

        if (!savedSession) {
            currentAccount = null;
            updateAccountButton();

            return false;
        }

        let accountId = savedSession;

        // Hỗ trợ session cũ dạng JSON
        try {
            const parsed = JSON.parse(savedSession);

            if (parsed && typeof parsed === "object") {
                accountId =
                    parsed.id ||
                    parsed.userId ||
                    "";
            }
        } catch {
            // Session ID dạng chuỗi bình thường
        }

        const accounts = getAccounts();

        currentAccount = accounts.find(account => {
            return account.id === accountId;
        }) || null;

        if (!currentAccount) {
            localStorage.removeItem(SESSION_KEY);
        }

        updateAccountButton();

        return !!currentAccount;

    } catch (error) {
        console.error("SESSION RESTORE ERROR:", error);

        currentAccount = null;

        updateAccountButton();

        return false;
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

function logoutAccount() {
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch (error) {
        console.error(error);
    }

    currentAccount = null;

    updateAccountButton();
    renderStories();

    toast("Đã đăng xuất");
}

if (accountButton) {
    accountButton.addEventListener("click", () => {
        if (currentAccount) {
            if (!confirm("Bạn muốn đăng xuất?")) {
                return;
            }

            logoutAccount();

        } else {
            showModal(authModal);
        }
    });
}

/* =========================================
   AUTH MODAL
========================================= */

if ($("closeAuth")) {
    $("closeAuth").addEventListener("click", () => {
        hideModal(authModal);
    });
}

document.querySelectorAll(".auth-tabs button")
    .forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".auth-tabs button")
                .forEach(item => {
                    item.classList.remove("active");
                });

            button.classList.add("active");

            const tab = button.dataset.tab;

            if (loginForm) {
                loginForm.classList.toggle(
                    "hidden",
                    tab !== "login"
                );
            }

            if (registerForm) {
                registerForm.classList.toggle(
                    "hidden",
                    tab !== "register"
                );
            }

            setMessage(authMessage, "");
        });
    });

/* =========================================
   REGISTER
========================================= */

if (registerForm) {
    registerForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (registerForm.dataset.busy === "true") {
            return;
        }

        registerForm.dataset.busy = "true";

        const submitButton =
            registerForm.querySelector('[type="submit"]');

        setButtonLoading(
            submitButton,
            true,
            "Tạo tài khoản"
        );

        try {
            const username =
                getFormValue(registerForm, "username").trim();

            const email =
                getFormValue(registerForm, "email")
                    .trim()
                    .toLowerCase();

            const password =
                getFormValue(registerForm, "password");

            setMessage(authMessage, "");

            if (username.length < 3) {
                throw new Error(
                    "Tên tài khoản cần ít nhất 3 ký tự."
                );
            }

            if (!/^[a-zA-Z0-9_.-]+$/.test(username)) {
                throw new Error(
                    "Tên tài khoản chỉ dùng chữ, số, dấu chấm, gạch dưới và gạch ngang."
                );
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                throw new Error(
                    "Email không hợp lệ."
                );
            }

            if (password.length < 8) {
                throw new Error(
                    "Mật khẩu cần ít nhất 8 ký tự."
                );
            }

            const accounts = getAccounts();

            const exists = accounts.some(account => {
                return (
                    account.email.toLowerCase() === email ||
                    account.username.toLowerCase() ===
                        username.toLowerCase()
                );
            });

            if (exists) {
                throw new Error(
                    "Email hoặc tên tài khoản đã tồn tại."
                );
            }

            if (!window.crypto || !crypto.subtle) {
                throw new Error(
                    "Trình duyệt không hỗ trợ mã hóa. Hãy mở website bằng HTTPS."
                );
            }

            const passwordHash =
                await hashPassword(password);

            const account = {
                id: createID(),
                username,
                email,
                passwordHash,
                createdAt: Date.now()
            };

            accounts.push(account);

            if (!saveAccounts(accounts)) {
                throw new Error(
                    "Không thể lưu tài khoản vào trình duyệt."
                );
            }

            // Kiểm tra tài khoản sau khi lưu
            const savedAccount = getAccounts().find(item => {
                return item.id === account.id;
            });

            if (!savedAccount) {
                throw new Error(
                    "Không tìm thấy tài khoản sau khi lưu."
                );
            }

            // Tự đăng nhập
            saveSession(savedAccount);

            renderStories();

            hideModal(authModal);

            registerForm.reset();

            toast("Đăng ký thành công!");

        } catch (error) {
            console.error("REGISTER ERROR:", error);

            setMessage(
                authMessage,
                error.message || "Không thể tạo tài khoản."
            );

        } finally {
            registerForm.dataset.busy = "false";

            setButtonLoading(
                submitButton,
                false,
                "Tạo tài khoản"
            );
        }
    });
}

/* =========================================
   LOGIN
========================================= */

if (loginForm) {
    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (loginForm.dataset.busy === "true") {
            return;
        }

        loginForm.dataset.busy = "true";

        const submitButton =
            loginForm.querySelector('[type="submit"]');

        setButtonLoading(
            submitButton,
            true,
            "Đăng nhập"
        );

        try {
            const email =
                getFormValue(loginForm, "email")
                    .trim()
                    .toLowerCase();

            const password =
                getFormValue(loginForm, "password");

            setMessage(authMessage, "");

            const account = getAccounts().find(item => {
                return item.email.toLowerCase() === email;
            });

            if (!account) {
                throw new Error(
                    "Email hoặc mật khẩu không chính xác."
                );
            }

            const passwordHash =
                await hashPassword(password);

            if (passwordHash !== account.passwordHash) {
                throw new Error(
                    "Email hoặc mật khẩu không chính xác."
                );
            }

            saveSession(account);

            renderStories();

            hideModal(authModal);

            loginForm.reset();

            toast("Đăng nhập thành công!");

        } catch (error) {
            console.error("LOGIN ERROR:", error);

            setMessage(
                authMessage,
                error.message || "Không thể đăng nhập."
            );

        } finally {
            loginForm.dataset.busy = "false";

            setButtonLoading(
                submitButton,
                false,
                "Đăng nhập"
            );
        }
    });
}

/* =========================================
   DATABASE
========================================= */

function openDatabase() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(
                new Error("Trình duyệt không hỗ trợ IndexedDB.")
            );

            return;
        }

        const request = indexedDB.open(
            DB_NAME,
            DB_VERSION
        );

        request.onupgradeneeded = event => {
            const database = event.target.result;

            let store;

            if (!database.objectStoreNames.contains(STORE_NAME)) {
                store = database.createObjectStore(
                    STORE_NAME,
                    { keyPath: "id" }
                );
            } else {
                store = event.target.transaction
                    .objectStore(STORE_NAME);
            }

            if (!store.indexNames.contains("createdAt")) {
                store.createIndex(
                    "createdAt",
                    "createdAt",
                    { unique: false }
                );
            }

            if (!store.indexNames.contains("userId")) {
                store.createIndex(
                    "userId",
                    "userId",
                    { unique: false }
                );
            }

            if (!store.indexNames.contains("expiresAt")) {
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
            reject(
                new Error(
                    "Database đang bị chặn bởi tab khác."
                )
            );
        };
    });
}

function getAllStories() {
    return new Promise((resolve, reject) => {
        if (!db) {
            reject(new Error("Database chưa sẵn sàng."));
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
            reject(new Error("Database chưa sẵn sàng."));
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
            reject(new Error("Database chưa sẵn sàng."));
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
   UPLOAD MODAL
========================================= */

if ($("openUpload")) {
    $("openUpload").addEventListener("click", () => {
        if (!currentAccount) {
            showModal(authModal);

            toast("Đăng nhập để đăng Story");

            return;
        }

        showModal(uploadModal);
    });
}

if ($("closeUpload")) {
    $("closeUpload").addEventListener(
        "click",
        closeUpload
    );
}

function closeUpload() {
    hideModal(uploadModal);

    selectedFile = null;

    if (storyFile) {
        storyFile.value = "";
    }

    if (storyCaption) {
        storyCaption.value = "";
    }

    if (previewBox) {
        previewBox.innerHTML = "";
        previewBox.classList.add("hidden");
    }

    if (publishStory) {
        publishStory.disabled = true;
        publishStory.textContent = "Đăng Story";
    }

    if (uploadStatus) {
        uploadStatus.textContent = "";
    }

    revokeURL(previewURL);

    previewURL = null;
}

/* =========================================
   FILE PREVIEW
========================================= */

if (storyFile) {
    storyFile.addEventListener("change", () => {
        const file = storyFile.files?.[0];

        selectedFile = null;

        if (publishStory) {
            publishStory.disabled = true;
        }

        if (previewBox) {
            previewBox.innerHTML = "";
            previewBox.classList.add("hidden");
        }

        revokeURL(previewURL);
        previewURL = null;

        setMessage(uploadStatus, "");

        if (!file) return;

        if (file.size > MAX_FILE_SIZE) {
            setMessage(
                uploadStatus,
                "File vượt quá 50MB."
            );

            storyFile.value = "";

            return;
        }

        const validImage =
            file.type.startsWith("image/");

        const validVideo =
            VIDEO_TYPES.includes(file.type);

        if (!validImage && !validVideo) {
            setMessage(
                uploadStatus,
                "Chỉ hỗ trợ ảnh và video MP4, WEBM."
            );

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
}

/* =========================================
   PUBLISH STORY
========================================= */

if (publishStory) {
    publishStory.addEventListener("click", async () => {
        if (publishing) return;

        if (!currentAccount) {
            toast("Bạn cần đăng nhập trước.");
            showModal(authModal);

            return;
        }

        if (!selectedFile) {
            toast("Hãy chọn ảnh hoặc video.");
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
                caption: storyCaption
                    ? storyCaption.value.trim()
                    : "",
                createdAt: now,
                expiresAt: now + STORY_LIFETIME
            };

            await saveStory(story);

            await loadStories();

            renderStories();

            closeUpload();

            notifyChanged();

            toast("Đăng Story thành công!");

        } catch (error) {
            console.error("PUBLISH ERROR:", error);

            setMessage(
                uploadStatus,
                "Không thể lưu Story. Bộ nhớ có thể đã đầy."
            );

        } finally {
            publishing = false;

            publishStory.textContent = "Đăng Story";

            publishStory.disabled = !selectedFile;
        }
    });
}

/* =========================================
   LOAD STORIES
========================================= */

async function loadStories() {
    const all = await getAllStories();

    const now = Date.now();

    stories = all.filter(story => {
        return (
            safeStory(story) &&
            story.expiresAt > now
        );
    });

    const expired = all.filter(story => {
        return (
            !safeStory(story) ||
            story.expiresAt <= now
        );
    });

    for (const story of expired) {
        if (story?.id) {
            await deleteStory(story.id);
        }
    }

    stories.sort(
        (a, b) => b.createdAt - a.createdAt
    );
}

/* =========================================
   STORY CARD
========================================= */

function createStoryCard(story) {
    const card = document.createElement("div");

    card.className = "story-card";

    const media = document.createElement(
        story.mediaType === "video"
            ? "video"
            : "img"
    );

    media.src = createCardURL(story.media);

    if (story.mediaType === "video") {
        media.muted = true;
        media.playsInline = true;
        media.preload = "metadata";
    } else {
        media.alt = "Story của " + story.username;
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
   RENDER STORIES
========================================= */

function renderStories() {
    if (!storyList || !myStories) return;

    clearCardURLs();

    storyList.innerHTML = "";
    myStories.innerHTML = "";

    const count = $("storyCount");

    if (count) {
        count.textContent = stories.length + " bài đăng";
    }

    if (!stories.length) {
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

    const mine = stories.filter(story => {
        return (
            currentAccount &&
            story.userId === currentAccount.id
        );
    });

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

            if (
                !currentAccount ||
                story.userId !== currentAccount.id
            ) {
                toast("Bạn không có quyền xóa Story này.");
                return;
            }

            if (!confirm("Bạn muốn xóa Story này?")) {
                return;
            }

            try {
                await deleteStory(story.id);

                await loadStories();

                renderStories();

                notifyChanged();

                toast("Đã xóa Story");

            } catch (error) {
                console.error("DELETE STORY ERROR:", error);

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
    if (!viewerProgress) return;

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

/* =========================================
   VIEWER TIMER
========================================= */

function startViewerProgress() {
    stopViewerTimers();

    viewerStartTime = Date.now();

    const story = viewerStories[viewerIndex];

    viewerDuration =
        story.mediaType === "video"
            ? 15000
            : 5000;

    const fill = viewerProgress
        ?.children[viewerIndex]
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
   STORY VIEWER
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

    viewerIndex = viewerStories.findIndex(item => {
        return item.id === story.id;
    });

    if (viewerIndex < 0) return;

    createProgressBars();

    showViewerStory();

    showModal(storyViewer);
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
        story.mediaType === "video"
            ? "video"
            : "img"
    );

    media.src = viewerURL;

    if (story.mediaType === "video") {
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
    } else {
        media.alt = "Story của " + story.username;
    }

    viewerContent.appendChild(media);

    if (viewerOwner) {
        viewerOwner.textContent = story.username;
    }

    if (viewerCaption) {
        viewerCaption.textContent = story.caption || "";
    }

    if (viewerTime) {
        viewerTime.textContent = formatTime(story.createdAt);
    }

    startViewerProgress();
}

function nextViewerStory() {
    if (viewerIndex < viewerStories.length - 1) {
        viewerIndex++;

        createProgressBars();

        showViewerStory();

    } else {
        closeViewer();
    }
}

function previousViewerStory() {
    if (viewerIndex > 0) {
        viewerIndex--;

        createProgressBars();

        showViewerStory();
    }
}

function closeViewer() {
    stopViewerTimers();

    hideModal(storyViewer);

    clearViewerMedia();

    viewerStories = [];
    viewerIndex = 0;
}

if ($("nextStory")) {
    $("nextStory").addEventListener(
        "click",
        nextViewerStory
    );
}

if ($("previousStory")) {
    $("previousStory").addEventListener(
        "click",
        previousViewerStory
    );
}

if ($("closeViewer")) {
    $("closeViewer").addEventListener(
        "click",
        closeViewer
    );
}

/* =========================================
   TOUCH SWIPE
========================================= */

let touchStartX = 0;
let touchStartY = 0;

if (viewerContent) {
    viewerContent.addEventListener(
        "touchstart",
        event => {
            const touch = event.changedTouches[0];

            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
        },
        { passive: true }
    );

    viewerContent.addEventListener(
        "touchend",
        event => {
            const touch = event.changedTouches[0];

            const dx = touch.clientX - touchStartX;
            const dy = touch.clientY - touchStartY;

            if (
                Math.abs(dx) > 60 &&
                Math.abs(dx) > Math.abs(dy)
            ) {
                if (dx < 0) {
                    nextViewerStory();
                } else {
                    previousViewerStory();
                }

                return;
            }

            if (
                Math.abs(dx) < 20 &&
                Math.abs(dy) < 20
            ) {
                const rect =
                    viewerContent.getBoundingClientRect();

                if (touch.clientX < rect.left + rect.width / 2) {
                    previousViewerStory();
                } else {
                    nextViewerStory();
                }
            }
        },
        { passive: true }
    );
}

/* =========================================
   KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", event => {
    if (
        !storyViewer ||
        storyViewer.classList.contains("hidden")
    ) {
        return;
    }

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
   CROSS TAB UPDATE
========================================= */

function notifyChanged() {
    try {
        localStorage.setItem(
            UPDATE_KEY,
            Date.now().toString()
        );
    } catch (error) {
        console.warn("UPDATE NOTIFY ERROR:", error);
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
    if (refreshing || !db) return;

    refreshing = true;

    try {
        await loadStories();

        renderStories();

    } catch (error) {
        console.error("STORIES REFRESH ERROR:", error);

    } finally {
        refreshing = false;
    }
}

/* =========================================
   STORY EXPIRATION
========================================= */

setInterval(async () => {
    if (!db || refreshing) return;

    await refreshStories();

}, 60000);

/* =========================================
   INIT
========================================= */

async function initStories() {
    if (initialized) return;

    initialized = true;

    try {
        // Khôi phục tài khoản
        loadSession();

        // Mở bộ nhớ Story
        db = await openDatabase();

        // Khôi phục lại phiên
        loadSession();

        // Tải dữ liệu
        await loadStories();

        // Render giao diện
        renderStories();

        console.log("LIFE HUB STORIES READY");

    } catch (error) {
        console.error("STORIES INIT ERROR:", error);

        if (storyList) {
            storyList.innerHTML = `
                <div class="empty-state">
                    Không thể mở bộ nhớ Stories.<br>
                    Hãy tải lại trang hoặc kiểm tra trình duyệt.
                </div>
            `;
        }
    }
}

initStories();
