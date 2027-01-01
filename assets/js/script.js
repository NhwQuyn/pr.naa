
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


/* MUSIC PLAYER */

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


/* PLAYLIST */

const playlistTracks = [
 {
  title:"Người Khóc Cùng Anh",
  artist:"Personal Playlist • Track 01",
  src:"https://files.catbox.moe/u9m9j7.mp3",
  cover:"https://cdn.upanhlaylink.com/i/f8P3cxuN.jpeg"
 },
 {
  title:"Ngủ Ngon Nhé Vợ Tương Lai",
  artist:"Personal Playlist • Track 02",
  src:"https://files.catbox.moe/qay9r2.mp3",
  cover:"https://cdn.upanhlaylink.com/i/d9TSNsvg.jpeg"
 },
{ 
  title:"Cưới Thôi Em",
  artist:"Personal Playlist • Track 03",
  src:"https://files.catbox.moe/pjxbik.mp3",
  cover:"https://cdn.upanhlaylink.com/i/bQEiBnrZ.jpeg"
  },
  {
  title:"Khó Gần Dễ Xa",
  artist:"Personal Playlist • Track 04",
  src:"https://files.catbox.moe/37abo4.mp3",
  cover:"https://cdn.upanhlaylink.com/i/v1qbt2rl.jpeg"
  },
  {
  title:"Nói Buông Là Buông",
  artist:"Personal Playlist • Track 05",
  src:"https://files.catbox.moe/2deut0.mp3",
  cover:"https://cdn.upanhlaylink.com/i/KRm8HdxU.jpeg"
  },
  {
  title:"Nói Trước Bước Không Qua",
  artist:"Personal Playlist • Track 06",
  src:"https://files.catbox.moe/akf5f5.mp3",
  cover:"https://cdn.upanhlaylink.com/i/VBvyioYw.jpeg"
  },
   {
  title:"Không Sao Đâu Em Đừng Buồn",
  artist:"Personal Playlist • Track 07",
  src:"https://files.catbox.moe/0iz353.mp3",
  cover:"https://cdn.upanhlaylink.com/i/MpMupJ8i.jpeg"
  }


];

let currentTrackIndex = 0;


function formatTime(seconds){
 if(!Number.isFinite(seconds)) return "00:00";

 const minutes = Math.floor(seconds/60);
 const secs = Math.floor(seconds%60);

 return String(minutes).padStart(2,"0")+":"+
        String(secs).padStart(2,"0");
}


/* MODAL */

function openMusicModal(){
 musicModal.classList.add("open");
 musicModal.setAttribute("aria-hidden","false");

 document.body.classList.add("modal-open");
}

function hideMusicModal(){
 musicModal.classList.remove("open");
 musicModal.setAttribute("aria-hidden","true");

 document.body.classList.remove("modal-open");
}

openMusicButton.addEventListener("click",openMusicModal);
closeMusicButton.addEventListener("click",hideMusicModal);

musicModal.addEventListener("click",event=>{
 if(event.target===musicModal){
  hideMusicModal();
 }
});

document.addEventListener("keydown",event=>{
 if(
  event.key==="Escape" &&
  musicModal.classList.contains("open")
 ){
  hideMusicModal();
 }
});


/* PLAYLIST RENDER */

function renderPlaylist(){

 playlistElement.innerHTML = "";

 playlistCount.textContent =
  String(playlistTracks.length).padStart(2,"0")+
  " TRACKS";

 playlistTracks.forEach((track,index)=>{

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

  info.append(title,artist);

  const indicator = document.createElement("i");

  indicator.className = "fa-solid fa-music track-indicator";

  button.append(image,info,indicator);

  button.addEventListener("click",()=>{
   if(index===currentTrackIndex && !audio.paused){
    return;
   }

   loadTrack(index,true);
  });

  playlistElement.appendChild(button);
 });

 updatePlaylistActive();
}


function updatePlaylistActive(){

 document.querySelectorAll(".playlist-track").forEach((item,index)=>{

  const active = index===currentTrackIndex;

  item.classList.toggle("active",active);

  const indicator = item.querySelector(".track-indicator");

  if(indicator){
   indicator.className =
    active && !audio.paused
     ? "fa-solid fa-volume-high track-indicator"
     : "fa-solid fa-music track-indicator";
  }
 });
}


/* LOAD TRACK */

function loadTrack(index,autoplay=false){

 if(index<0 || index>=playlistTracks.length) return;

 currentTrackIndex = index;

 const track = playlistTracks[currentTrackIndex];

 audio.pause();

 audio.src = track.src;
 audio.load();

 modalMusicCover.src = track.cover;
 modalMusicName.textContent = track.title;
 modalMusicArtist.textContent = track.artist;
 modalMusicStatus.textContent = "Ready to play";

 modalCurrentTime.textContent = "00:00";
 modalDuration.textContent = "00:00";

 modalProgressFill.style.width = "0%";

 modalProgress.setAttribute("aria-valuenow","0");

 updatePlaylistActive();
 updatePlayButton();

 if(autoplay){
  playMusic();
 }
}


/* PLAY / PAUSE */

function updatePlayButton(){

 modalPlayButton.innerHTML = audio.paused
  ? '<i class="fa-solid fa-play"></i>'
  : '<i class="fa-solid fa-pause"></i>';

 modalPlayButton.setAttribute(
  "aria-label",
  audio.paused?"Phát nhạc":"Tạm dừng"
 );

 updatePlaylistActive();
}


async function playMusic(){

 if(!audio.src){
  showToast("NO TRACK SELECTED");
  return;
 }

 try{

  await audio.play();

 }catch(error){

  modalMusicStatus.textContent = "Unable to play audio";

  showToast("CANNOT PLAY THIS AUDIO");
 }

 updatePlayButton();
}


function toggleMusic(){

 if(audio.paused){
  playMusic();
 }else{
  audio.pause();
 }
}


/* NEXT / PREVIOUS */

function nextTrack(){

 const nextIndex =
  (currentTrackIndex+1)%playlistTracks.length;

 loadTrack(nextIndex,true);
}


function previousTrack(){

 const previousIndex =
  (currentTrackIndex-1+playlistTracks.length)%playlistTracks.length;

 loadTrack(previousIndex,true);
}


modalPlayButton.addEventListener("click",toggleMusic);
modalNext.addEventListener("click",nextTrack);
modalPrevious.addEventListener("click",previousTrack);


/* AUDIO EVENTS */

audio.addEventListener("loadedmetadata",()=>{
 modalDuration.textContent = formatTime(audio.duration);
});


audio.addEventListener("timeupdate",()=>{

 modalCurrentTime.textContent = formatTime(audio.currentTime);

 if(audio.duration){

  const percentage =
   audio.currentTime/audio.duration*100;

  modalProgressFill.style.width = percentage+"%";

  modalProgress.setAttribute(
   "aria-valuenow",
   String(Math.round(percentage))
  );
 }
});


audio.addEventListener("play",()=>{

 modalMusicStatus.textContent = "Now playing";

 updatePlayButton();
});


audio.addEventListener("pause",()=>{

 if(audio.currentTime>0 && !audio.ended){
  modalMusicStatus.textContent = "Paused";
 }

 updatePlayButton();
});


audio.addEventListener("ended",()=>{

 modalMusicStatus.textContent = "Track finished";

 nextTrack();
});


audio.addEventListener("error",()=>{

 modalMusicStatus.textContent = "Audio unavailable";

 showToast("AUDIO SOURCE ERROR");

 updatePlayButton();
});


/* SEEK */

function seekAudio(clientX){

 if(!Number.isFinite(audio.duration) || audio.duration<=0){
  return;
 }

 const rect = modalProgress.getBoundingClientRect();

 const ratio = Math.max(
  0,
  Math.min(1,(clientX-rect.left)/rect.width)
 );

 audio.currentTime = ratio*audio.duration;
}


modalProgress.addEventListener("click",event=>{
 seekAudio(event.clientX);
});


modalProgress.addEventListener("keydown",event=>{

 if(!Number.isFinite(audio.duration)) return;

 if(event.key==="ArrowRight"){

  audio.currentTime = Math.min(
   audio.duration,
   audio.currentTime+5
  );

 }else if(event.key==="ArrowLeft"){

  audio.currentTime = Math.max(
   0,
   audio.currentTime-5
  );
 }
});


/* VOLUME */

modalVolume.addEventListener("input",()=>{

 audio.volume = Number(modalVolume.value);
 audio.muted = false;
});

audio.volume = Number(modalVolume.value);


/* INITIALIZE MUSIC */

renderPlaylist();
loadTrack(0,false);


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


/* ========================================
   STATISTICS & CONTACT — FIXED
======================================== */

(function () {
    "use strict";

    function initStatisticsContact() {

        const statistics = document.getElementById("statistics");
        const rings = document.querySelectorAll(".sc-ring");
        const replayButton = document.getElementById("replayStats");

        const popup = document.getElementById("contactPopup");
        const togglePopup = document.getElementById("togglePopup");
        const closePopup = document.getElementById("closePopup");

        /* =================================
           STATISTICS
        ================================= */

        let statTimers = [];

        function stopStatistics() {
            statTimers.forEach(function (timer) {
                clearInterval(timer);
            });

            statTimers = [];
        }

        function animateStatistics() {

            stopStatistics();

            rings.forEach(function (ring) {

                const target = parseInt(ring.getAttribute("data-target"), 10);
                const number = ring.querySelector("strong");

                if (!number || !Number.isFinite(target)) return;

                let current = 0;

                ring.style.setProperty("--sc-progress", "0%");
                number.textContent = "0%";

                const duration = 1500;
                const start = Date.now();

                const timer = setInterval(function () {

                    const elapsed = Date.now() - start;
                    const progress = Math.min(elapsed / duration, 1);

                    current = Math.round(target * progress);

                    ring.style.setProperty(
                        "--sc-progress",
                        current + "%"
                    );

                    number.textContent = current + "%";

                    if (progress >= 1) {
                        clearInterval(timer);
                    }

                }, 16);

                statTimers.push(timer);

            });
        }

        if (statistics && rings.length > 0) {

            if ("IntersectionObserver" in window) {

                let played = false;

                const observer = new IntersectionObserver(function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting && !played) {
                            played = true;
                            animateStatistics();
                            observer.disconnect();
                        }

                    });

                }, {
                    threshold: 0.2
                });

                observer.observe(statistics);

            } else {
                animateStatistics();
            }

        }

        if (replayButton) {
            replayButton.addEventListener("click", animateStatistics);
        }


        /* =================================
           CONTACT POPUP
        ================================= */

        function closeContactPopup() {

            if (!popup || !togglePopup) return;

            popup.classList.remove("active");
            togglePopup.setAttribute("aria-expanded", "false");

        }

        if (popup && togglePopup) {

            togglePopup.setAttribute("aria-expanded", "false");

            togglePopup.addEventListener("click", function (event) {

                event.stopPropagation();

                const isOpen = popup.classList.toggle("active");

                togglePopup.setAttribute(
                    "aria-expanded",
                    isOpen ? "true" : "false"
                );

            });

            if (closePopup) {

                closePopup.addEventListener("click", function (event) {
                    event.stopPropagation();
                    closeContactPopup();
                });

            }

            document.addEventListener("click", function (event) {

                if (
                    !popup.contains(event.target) &&
                    !togglePopup.contains(event.target)
                ) {
                    closeContactPopup();
                }

            });

            document.addEventListener("keydown", function (event) {

                if (event.key === "Escape") {
                    closeContactPopup();
                }

            });

        }


        /* =================================
           COPY CONTACT
        ================================= */

        function fallbackCopy(text) {

            const textarea = document.createElement("textarea");

            textarea.value = text;
            textarea.setAttribute("readonly", "");

            textarea.style.position = "fixed";
            textarea.style.left = "-9999px";

            document.body.appendChild(textarea);

            textarea.select();

            let success = false;

            try {
                success = document.execCommand("copy");
            } catch (error) {
                success = false;
            }

            document.body.removeChild(textarea);

            return success;
        }

        async function copyContact(text, button) {

            if (!text || !button) return;

            const originalText = button.textContent;

            try {

                let success = false;

                if (
                    navigator.clipboard &&
                    window.isSecureContext
                ) {

                    await navigator.clipboard.writeText(text);
                    success = true;

                } else {

                    success = fallbackCopy(text);

                }

                if (!success) {
                    throw new Error("Copy failed");
                }

                button.textContent = "Copied!";
                button.classList.add("copied");

                if (typeof window.showToast === "function") {
                    window.showToast("COPIED SUCCESSFULLY");
                }

                setTimeout(function () {

                    button.textContent = originalText;
                    button.classList.remove("copied");

                }, 1600);

            } catch (error) {

                button.textContent = "Failed";

                if (typeof window.showToast === "function") {
                    window.showToast("UNABLE TO COPY");
                }

                setTimeout(function () {
                    button.textContent = originalText;
                }, 1600);

            }

        }

        document.querySelectorAll(".sc-copy-action").forEach(function (button) {

            button.addEventListener("click", function () {

                copyContact(
                    button.getAttribute("data-copy"),
                    button
                );

            });

        });

    }


    /* SUPPORT BOTH SCRIPT LOADING MODES */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initStatisticsContact,
            { once: true }
        );

    } else {

        initStatisticsContact();

    }

})();
