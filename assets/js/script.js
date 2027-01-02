
/* ========================================
   HYBRID PORTFOLIO
   Nguyen Le Thanh Loc
======================================== */



/* ========================================
   PAGE LOADER
======================================== */

(function () {

    const loader = document.getElementById("pageLoader");

    if (!loader) return;

    function hideLoader() {
        loader.classList.add("hide");

        document.body.classList.remove("page-loading");

        setTimeout(() => {
            loader.remove();
        }, 800);
    }

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 500);
    } else {
        window.addEventListener("load", () => {
            setTimeout(hideLoader, 500);
        }, { once: true });
    }

})();



/* CLOCK */

const clockElement = document.getElementById("clock");
const yearElement = document.getElementById("year");

function updateClock(){
 const now = new Date();

 if(clockElement){
  clockElement.textContent = now.toLocaleTimeString("vi-VN",{
   hour12:false
  });
 }

 if(yearElement){
  yearElement.textContent = now.getFullYear();
 }
}

updateClock();
setInterval(updateClock,1000);


/* MOBILE MENU */

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click",()=>{
 sidebar.classList.toggle("open");

 const isOpen = sidebar.classList.contains("open");

 menuToggle.innerHTML = isOpen
  ? '<i class="fa-solid fa-xmark"></i>'
  : '<i class="fa-solid fa-bars"></i>';

 menuToggle.setAttribute(
  "aria-label",
  isOpen?"Đóng menu":"Mở menu"
 );
});

document.querySelectorAll(".nav a").forEach(link=>{
 link.addEventListener("click",()=>{
  document.querySelectorAll(".nav a").forEach(item=>{
   item.classList.remove("active");
  });

  link.classList.add("active");
  sidebar.classList.remove("open");

  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  menuToggle.setAttribute("aria-label","Mở menu");
 });
});


/* TOAST */

let toastTimer;

function showToast(message){
 const toast = document.getElementById("toast");

 toast.textContent = message;
 toast.classList.add("show");

 clearTimeout(toastTimer);

 toastTimer = setTimeout(()=>{
  toast.classList.remove("show");
 },2200);
}


/* NOTIFICATION */

document.getElementById("notifyButton").addEventListener("click",()=>{
 showToast("WELCOME TO MY PROFILE ❤️");
});


/* THEME */

let lightMode = false;

document.getElementById("themeButton").addEventListener("click",()=>{
 lightMode = !lightMode;

 if(lightMode){
  document.documentElement.style.setProperty("--bg","#e9e6f5");
  document.documentElement.style.setProperty("--panel","rgba(255,255,255,.91)");
  document.documentElement.style.setProperty("--text","#171326");
  document.documentElement.style.setProperty("--muted","#625b76");

  document.body.style.color="#171326";

  showToast("LIGHT MODE");

 }else{
  document.documentElement.style.setProperty("--bg","#080713");
  document.documentElement.style.setProperty("--panel","rgba(17,15,33,.86)");
  document.documentElement.style.setProperty("--text","#f5f1ff");
  document.documentElement.style.setProperty("--muted","#a29bb9");

  document.body.style.color="";

  showToast("DARK MODE");
 }
});


/* =========================
   HERO TERMINAL RGB LED
========================= */

(() => {
    "use strict";

    const history = document.getElementById("terminalHistory");

    if (!history) return;

    const prompt = "nglethloc@portfolio:~$";

    const ledColors = [
        "#ff1744",
        "#ff9100",
        "#ffee00",
        "#00ff85",
        "#00eaff",
        "#7b2cff",
        "#ff00d4"
    ];

    const commands = [
        {
            command: "whoami",
            output: "IT Enthusiast / Web Developer / UI Designer",
            className: "terminal-role"
        },

        {
            command: "cat about.txt",
            output: "Hello! My name is ",
            name: "Nguyen Le Thanh Loc",
            ending: ", from Hue, Vietnam."
        },

        {
            command: "cat interests.txt",
            output: "I am passionate about technology, web development, programming and user interface design."
        },

        {
            command: "cat interests_extra.txt",
            output: "My main interests lie in exploring new ideas, developing digital experiences and continuously improving my skills."
        },

        {
            command: "echo $MOTTO",
            output: "Constantly learning, exploring and creating.",
            className: "terminal-motto"
        },

        {
            command: "profile --views",
            output: "profile_views: 1.5K+ visitors",
            className: "terminal-role"
        }
    ];

    const sleep = ms =>
        new Promise(resolve => setTimeout(resolve, ms));

    let running = false;

    /* TYPEWRITER */

    async function typeText(element, text, speed = 25) {

        for (const char of text) {

            if (!running) return;

            element.textContent += char;

            await sleep(speed);
        }
    }

    /* CREATE COMMAND */

    function createCommand() {

        const line = document.createElement("div");

        line.className = "terminal-line";

        const promptElement = document.createElement("span");

        promptElement.className = "terminal-prompt";

        promptElement.textContent = prompt;

        const commandElement = document.createElement("span");

        commandElement.className = "terminal-command";

        line.append(
            promptElement,
            commandElement
        );

        history.appendChild(line);

        return commandElement;
    }

    /* CREATE OUTPUT */

    function createOutput(className = "") {

        const output = document.createElement("div");

        output.className =
            "terminal-output " + className;

        history.appendChild(output);

        return output;
    }

    /* RGB LED NAME */

    function createLEDName(name) {

        const container = document.createElement("span");

        container.className = "terminal-led-name";

        [...name].forEach((char, index) => {

            const letter = document.createElement("span");

            letter.className = "led-letter";

            letter.textContent = char;

            letter.style.setProperty(
                "--led-color",
                ledColors[index % ledColors.length]
            );

            letter.style.setProperty(
                "--led-delay",
                `${index * 0.08}s`
            );

            container.appendChild(letter);

        });

        return container;
    }

    /* TERMINAL PROCESS */

    async function runTerminal() {

        if (running) return;

        running = true;

        while (running) {

            history.innerHTML = "";

            for (const item of commands) {

                if (!running) return;

                const commandElement = createCommand();

                await typeText(
                    commandElement,
                    item.command,
                    35
                );

                await sleep(350);

                const output = createOutput(
                    item.className || ""
                );

                /* SPECIAL RGB NAME */

                if (item.name) {

                    output.appendChild(
                        document.createTextNode(item.output)
                    );

                    output.appendChild(
                        createLEDName(item.name)
                    );

                    output.appendChild(
                        document.createTextNode(item.ending)
                    );

                } else {

                    await typeText(
                        output,
                        item.output,
                        22
                    );

                }

                await sleep(700);
            }

            /* FINAL PROMPT */

            const finalLine = document.createElement("div");

            finalLine.className = "terminal-line";

            const finalPrompt = document.createElement("span");

            finalPrompt.className = "terminal-prompt";

            finalPrompt.textContent = prompt;

            const cursor = document.createElement("span");

            cursor.className = "terminal-cursor";

            finalLine.append(
                finalPrompt,
                cursor
            );

            history.appendChild(finalLine);

            /* HOLD */

            await sleep(3500);

            /* CLEAR */

            history.style.transition = "opacity 0.6s";

            history.style.opacity = "0";

            await sleep(650);

            history.innerHTML = "";

            history.style.opacity = "1";

            await sleep(400);

        }

    }

    runTerminal();

})();


/* ========================================
   MY GALLERY - HOMEPAGE
======================================== */

const galleryPreview = document.getElementById("galleryPreview");

const galleryImages = [
    {
        src: "https://cdn.upanhlaylink.com/i/f9XbOliH.jpeg",
        alt: "Gallery image 01"
    },
    {
        src: "https://cdn.upanhlaylink.com/i/TLmSmC5A.jpeg",
        alt: "Gallery image 02"
    },
    {
        src: "https://cdn.upanhlaylink.com/i/tuOWdtPd.jpeg",
        alt: "Gallery image 03"
    },
    {
        src: "https://cdn.upanhlaylink.com/i/L39Ivcxq.jpeg",
        alt: "Gallery image 04"
    }
];

if (galleryPreview) {
    galleryPreview.innerHTML = galleryImages.map(image => `
        <div class="gallery-item">
            <img src="${image.src}" alt="${image.alt}" loading="lazy">
        </div>
    `).join("");
}

/* SEARCH */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keydown",event=>{
 if(event.key!=="Enter") return;

 const query = searchInput.value.trim().toLowerCase();

 if(!query) return;

 const targets = [
  ...document.querySelectorAll(".hero,.card,.gallery-section")
 ];

 const match = targets.find(element=>
  element.innerText.toLowerCase().includes(query)
 );

 if(match){
  match.scrollIntoView({
   behavior:"smooth",
   block:"center"
  });

  match.style.outline="1px solid #a16aff";

  setTimeout(()=>{
   match.style.outline="";
  },1800);

 }else{
  showToast("NO MATCH FOUND");
 }
});



/* ========================================
   MUSIC PLAYER — HYBRID PORTFOLIO
   Improved Audio Engine
======================================== */

(() => {
    "use strict";

    const audio = document.getElementById("audio");
    const musicModal = document.getElementById("musicModal");

    const openMusicButton = document.getElementById("musicSettingsButton");
    const closeMusicButton = document.getElementById("closeMusicModal");

    const modalMusicCover = document.getElementById("modalMusicCover");
    const modalMusicName = document.getElementById("modalMusicName");
    const modalMusicArtist = document.getElementById("modalMusicArtist");
    const modalMusicStatus = document.getElementById("modalMusicStatus");

    const modalPlayButton = document.getElementById("modalPlayButton");
    const modalPrevious = document.getElementById("modalPrevious");
    const modalNext = document.getElementById("modalNext");

    const modalProgress = document.getElementById("modalProgress");
    const modalProgressFill = document.getElementById("modalProgressFill");

    const modalCurrentTime = document.getElementById("modalCurrentTime");
    const modalDuration = document.getElementById("modalDuration");

    const modalVolume = document.getElementById("modalVolume");
    const playlistElement = document.getElementById("playlist");
    const playlistCount = document.getElementById("playlistCount");

    /* CHECK ELEMENTS */

    const requiredElements = [
        audio,
        musicModal,
        openMusicButton,
        closeMusicButton,
        modalMusicCover,
        modalMusicName,
        modalMusicArtist,
        modalMusicStatus,
        modalPlayButton,
        modalPrevious,
        modalNext,
        modalProgress,
        modalProgressFill,
        modalCurrentTime,
        modalDuration,
        modalVolume,
        playlistElement,
        playlistCount
    ];

    if (requiredElements.some(element => !element)) {
        console.error("Music Player: Missing HTML element.");
        return;
    }

    /* AUDIO CONFIGURATION */

    audio.preload = "metadata";
    audio.playsInline = true;

    /* PLAYLIST */

    const playlistTracks = [
        {
            title: "Người Khóc Cùng Anh",
            artist: "Personal Playlist • Track 01",
            src: "https://files.catbox.moe/u9m9j7.mp3",
            cover: "https://cdn.upanhlaylink.com/i/f8P3cxuN.jpeg"
        },
        {
            title: "Ngủ Ngon Nhé Vợ Tương Lai",
            artist: "Personal Playlist • Track 02",
            src: "https://files.catbox.moe/qay9r2.mp3",
            cover: "https://cdn.upanhlaylink.com/i/d9TSNsvg.jpeg"
        },
        {
            title: "Cưới Thôi Em",
            artist: "Personal Playlist • Track 03",
            src: "https://files.catbox.moe/pjxbik.mp3",
            cover: "https://cdn.upanhlaylink.com/i/bQEiBnrZ.jpeg"
        },
        {
            title: "Khó Gần Dễ Xa",
            artist: "Personal Playlist • Track 04",
            src: "https://files.catbox.moe/37abo4.mp3",
            cover: "https://cdn.upanhlaylink.com/i/v1qbt2rl.jpeg"
        },
        {
            title: "Nói Buông Là Buông",
            artist: "Personal Playlist • Track 05",
            src: "https://files.catbox.moe/2deut0.mp3",
            cover: "https://cdn.upanhlaylink.com/i/KRm8HdxU.jpeg"
        },
        {
            title: "Nói Trước Bước Không Qua",
            artist: "Personal Playlist • Track 06",
            src: "https://files.catbox.moe/akf5f5.mp3",
            cover: "https://cdn.upanhlaylink.com/i/VBvyioYw.jpeg"
        },
        {
            title: "Không Sao Đâu Em Đừng Buồn",
            artist: "Personal Playlist • Track 07",
            src: "https://files.catbox.moe/0iz353.mp3",
            cover: "https://cdn.upanhlaylink.com/i/MpMupJ8i.jpeg"
        }
    ];

    let currentTrackIndex = 0;
    let loadingTrack = false;

    /* TIME FORMAT */

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "00:00";

        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(secs).padStart(2, "0")
        );
    }

    /* STATUS */

    function setStatus(message) {
        modalMusicStatus.textContent = message;
    }

    /* MODAL */

    function openMusicModal() {
        musicModal.classList.add("open");
        musicModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function hideMusicModal() {
        musicModal.classList.remove("open");
        musicModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    openMusicButton.addEventListener("click", openMusicModal);
    closeMusicButton.addEventListener("click", hideMusicModal);

    musicModal.addEventListener("click", event => {
        if (event.target === musicModal) {
            hideMusicModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            musicModal.classList.contains("open")
        ) {
            hideMusicModal();
        }
    });

    /* PLAY BUTTON */

    function updatePlayButton() {
        const playing = !audio.paused && !audio.ended;

        modalPlayButton.innerHTML = playing
            ? '<i class="fa-solid fa-pause"></i>'
            : '<i class="fa-solid fa-play"></i>';

        modalPlayButton.setAttribute(
            "aria-label",
            playing ? "Tạm dừng" : "Phát nhạc"
        );

        updatePlaylistActive();
    }

    /* PLAYLIST ACTIVE */

    function updatePlaylistActive() {
        playlistElement
            .querySelectorAll(".playlist-track")
            .forEach((item, index) => {

                const active = index === currentTrackIndex;

                item.classList.toggle("active", active);

                const indicator = item.querySelector(
                    ".track-indicator"
                );

                if (indicator) {
                    indicator.className =
                        active && !audio.paused
                            ? "fa-solid fa-volume-high track-indicator"
                            : "fa-solid fa-music track-indicator";
                }
            });
    }

    /* RENDER PLAYLIST */

    function renderPlaylist() {
        playlistElement.innerHTML = "";

        playlistCount.textContent =
            String(playlistTracks.length).padStart(2, "0") +
            " TRACKS";

        playlistTracks.forEach((track, index) => {

            const button = document.createElement("button");
            button.type = "button";
            button.className = "playlist-track";

            const image = document.createElement("img");
            image.src = track.cover;
            image.alt = "";

            const info = document.createElement("span");
            info.className = "track-info";

            const title = document.createElement("strong");
            title.textContent = track.title;

            const artist = document.createElement("small");
            artist.textContent = track.artist;

            info.append(title, artist);

            const indicator = document.createElement("i");
            indicator.className =
                "fa-solid fa-music track-indicator";

            button.append(image, info, indicator);

            button.addEventListener("click", () => {
                if (
                    index === currentTrackIndex &&
                    !audio.paused
                ) {
                    return;
                }

                loadTrack(index, true);
            });

            playlistElement.appendChild(button);
        });

        updatePlaylistActive();
    }

    /* LOAD TRACK */

    function loadTrack(index, autoplay = false) {
        if (
            index < 0 ||
            index >= playlistTracks.length
        ) return;

        currentTrackIndex = index;

        const track = playlistTracks[index];

        loadingTrack = true;

        audio.pause();

        audio.removeAttribute("src");
        audio.load();

        audio.src = track.src;

        modalMusicCover.src = track.cover;
        modalMusicName.textContent = track.title;
        modalMusicArtist.textContent = track.artist;

        modalCurrentTime.textContent = "00:00";
        modalDuration.textContent = "00:00";

        modalProgressFill.style.width = "0%";
        modalProgress.setAttribute("aria-valuenow", "0");

        setStatus("Loading audio...");

        updatePlaylistActive();
        updatePlayButton();

        audio.load();

        if (autoplay) {
            playMusic();
        }
    }

    /* PLAY MUSIC */

    async function playMusic() {

        if (!audio.src) {
            setStatus("No audio selected");
            return;
        }

        if (!audio.paused) return;

        setStatus("Loading audio...");

        try {
            await audio.play();

        } catch (error) {

            console.error("Audio playback error:", error);

            if (error.name === "NotAllowedError") {
                setStatus("Tap PLAY to start music");
            } else if (error.name === "NotSupportedError") {
                setStatus("Unsupported audio format");
            } else if (error.name === "AbortError") {
                setStatus("Playback interrupted");
            } else {
                setStatus("Unable to play audio");
            }

            showToast("CANNOT PLAY AUDIO");
        }

        updatePlayButton();
    }

    /* TOGGLE */

    function toggleMusic() {
        if (audio.paused) {
            playMusic();
        } else {
            audio.pause();
        }
    }

    /* NEXT / PREVIOUS */

    function nextTrack() {
        const nextIndex =
            (currentTrackIndex + 1) % playlistTracks.length;

        loadTrack(nextIndex, true);
    }

    function previousTrack() {
        const previousIndex =
            (currentTrackIndex - 1 + playlistTracks.length) %
            playlistTracks.length;

        loadTrack(previousIndex, true);
    }

    modalPlayButton.addEventListener("click", toggleMusic);
    modalNext.addEventListener("click", nextTrack);
    modalPrevious.addEventListener("click", previousTrack);

    /* AUDIO EVENTS */

    audio.addEventListener("loadstart", () => {
        setStatus("Loading audio...");
    });

    audio.addEventListener("loadedmetadata", () => {
        modalDuration.textContent = formatTime(audio.duration);
        loadingTrack = false;
    });

    audio.addEventListener("canplay", () => {
        loadingTrack = false;

        if (audio.paused) {
            setStatus("Ready to play");
        }
    });

    audio.addEventListener("playing", () => {
        setStatus("Now playing");
        updatePlayButton();
    });

    audio.addEventListener("pause", () => {
        if (!audio.ended && audio.currentSrc) {
            setStatus("Paused");
        }

        updatePlayButton();
    });

    audio.addEventListener("waiting", () => {
        setStatus("Buffering...");
    });

    audio.addEventListener("stalled", () => {
        setStatus("Connection interrupted...");
    });

    audio.addEventListener("timeupdate", () => {

        modalCurrentTime.textContent =
            formatTime(audio.currentTime);

        if (
            Number.isFinite(audio.duration) &&
            audio.duration > 0
        ) {
            const percentage =
                audio.currentTime / audio.duration * 100;

            modalProgressFill.style.width =
                percentage + "%";

            modalProgress.setAttribute(
                "aria-valuenow",
                String(Math.round(percentage))
            );
        }
    });

    audio.addEventListener("ended", () => {
        setStatus("Track finished");
        nextTrack();
    });

    /* AUDIO ERROR DETAILS */

    audio.addEventListener("error", () => {

        const errorCode = audio.error
            ? audio.error.code
            : 0;

        const errorMessages = {
            1: "Audio loading aborted",
            2: "Network error — check MP3 URL",
            3: "Audio decoding failed",
            4: "Unsupported audio source"
        };

        const message =
            errorMessages[errorCode] || "Unknown audio error";

        loadingTrack = false;

        console.error("AUDIO ERROR:", {
            code: errorCode,
            message,
            source: audio.currentSrc
        });

        setStatus(message);

        showToast("AUDIO ERROR: " + errorCode);

        updatePlayButton();
    });

    /* SEEK */

    function seekAudio(clientX) {

        if (
            !Number.isFinite(audio.duration) ||
            audio.duration <= 0
        ) return;

        const rect = modalProgress.getBoundingClientRect();

        if (rect.width <= 0) return;

        const ratio = Math.max(
            0,
            Math.min(1, (clientX - rect.left) / rect.width)
        );

        audio.currentTime = ratio * audio.duration;
    }

    modalProgress.addEventListener("click", event => {
        seekAudio(event.clientX);
    });

    modalProgress.addEventListener("keydown", event => {

        if (!Number.isFinite(audio.duration)) return;

        if (event.key === "ArrowRight") {
            audio.currentTime = Math.min(
                audio.duration,
                audio.currentTime + 5
            );
        }

        if (event.key === "ArrowLeft") {
            audio.currentTime = Math.max(
                0,
                audio.currentTime - 5
            );
        }
    });

    /* VOLUME */

    function updateVolume() {
        const volume = Math.max(
            0,
            Math.min(1, Number(modalVolume.value))
        );

        audio.volume = volume;
        audio.muted = volume === 0;
    }

    modalVolume.addEventListener("input", updateVolume);

    updateVolume();

    /* INITIALIZE */

    renderPlaylist();

    loadTrack(0, false);

})();



/* COUNTERS */

const skillCount =
 document.querySelectorAll(".skill").length;

const projectCount =
 document.querySelectorAll(".project").length;

document.getElementById("heroSkills").textContent =
 skillCount+"+";

document.getElementById("heroProjects").textContent =
 String(projectCount).padStart(2,"0")+"+";


/* PARTICLES */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame = null;


function resizeCanvas(){

 const ratio = Math.min(
  window.devicePixelRatio||1,
  2
 );

 canvas.width = window.innerWidth*ratio;
 canvas.height = window.innerHeight*ratio;

 ctx.setTransform(ratio,0,0,ratio,0,0);

 particles = [];

 const count = Math.min(
  75,
  Math.floor(window.innerWidth/13)
 );

 for(let i=0;i<count;i++){

  particles.push({

   x:Math.random()*window.innerWidth,

   y:Math.random()*window.innerHeight,

   size:Math.random()*2+.5,

   speed:Math.random()*.4+.1,

   alpha:Math.random()*.5+.15

  });
 }
}


function animateParticles(){

 if(document.hidden || !ctx) return;

 ctx.clearRect(
  0,
  0,
  window.innerWidth,
  window.innerHeight
 );

 particles.forEach(p=>{

  ctx.beginPath();

  ctx.arc(
   p.x,
   p.y,
   p.size,
   0,
   Math.PI*2
  );

  ctx.fillStyle=`rgba(173,125,255,${p.alpha})`;

  ctx.fill();

  p.y-=p.speed;

  if(p.y<-5){

   p.y=window.innerHeight+5;

   p.x=Math.random()*window.innerWidth;
  }
 });

 animationFrame=requestAnimationFrame(animateParticles);
}


function startParticles(){

 if(animationFrame!==null || document.hidden){
  return;
 }

 animateParticles();
}


function stopParticles(){

 if(animationFrame!==null){

  cancelAnimationFrame(animationFrame);

  animationFrame=null;
 }
}


resizeCanvas();
startParticles();


window.addEventListener("resize",()=>{
 resizeCanvas();
});


document.addEventListener("visibilitychange",()=>{

 if(document.hidden){

  stopParticles();

 }else{

  startParticles();
 }
});


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll(
 "#home,#about,#skills,#projects,#gallery,#blog,#contact"
);


const observer = new IntersectionObserver(entries=>{

 entries.forEach(entry=>{

  if(!entry.isIntersecting) return;

  const id = entry.target.id;

  document.querySelectorAll(".nav a").forEach(link=>{

   link.classList.toggle(
    "active",
    link.getAttribute("href")==="#"+id
   );
  });
 });

},{threshold:.35});


sections.forEach(section=>{
 observer.observe(section);
});

document.addEventListener("DOMContentLoaded", function () {
    const hub = document.getElementById("lifeHub");
    const toggle = document.getElementById("lifeHubToggle");
    const menu = document.getElementById("lifeHubMenu");

    if (!hub || !toggle || !menu) return;

    toggle.addEventListener("click", function (e) {
        e.stopPropagation();

        const isOpen = hub.classList.toggle("is-open");
        toggle.classList.toggle("is-open", isOpen);

        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("click", function (e) {
        if (!hub.contains(e.target)) {
            hub.classList.remove("is-open");
            toggle.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
});
