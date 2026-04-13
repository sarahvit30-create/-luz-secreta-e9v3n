let ytPlayer;
let ytReady = false;
let musicWanted = false;

const musicToggle = document.getElementById("musicToggle");

function updateMusicButton() {
  musicToggle.textContent = musicWanted ? "Pausar" : "Musica";
}

function playMusic() {
  musicWanted = true;
  updateMusicButton();
  if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
    ytPlayer.playVideo();
  }
}

function pauseMusic() {
  musicWanted = false;
  updateMusicButton();
  if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
    ytPlayer.pauseVideo();
  }
}

musicToggle.addEventListener("click", () => {
  if (musicWanted) {
    pauseMusic();
  } else {
    playMusic();
  }
});

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("yt-player", {
    videoId: "wSGoUSwNb44",
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: "wSGoUSwNb44"
    },
    events: {
      onReady: function () {
        ytReady = true;
        if (musicWanted) {
          playMusic();
        }
      }
    }
  });
};

(function loadYouTubeApi() {
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

const rain = document.getElementById("rain");
for (let i = 0; i < 100; i += 1) {
  const el = document.createElement("div");
  el.className = "sym";
  el.textContent = "\u2696\uFE0F";
  const sz = (Math.random() * 44 + 16).toFixed(0);
  const dur = (Math.random() * 3 + 2).toFixed(2);
  const del = (Math.random() * 8).toFixed(2);
  const rot = (Math.random() * 540 - 270).toFixed(0);
  el.style.cssText = [
    "font-size:" + sz + "px",
    "--dur:" + dur + "s",
    "--del:" + del + "s",
    "--rot:" + rot + "deg",
    "left:" + (Math.random() * 102).toFixed(1) + "%"
  ].join(";");
  rain.appendChild(el);
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function showCount(num) {
  const el = document.getElementById("count");
  el.textContent = num;
  el.className = "count-pop";
  await wait(720);
  el.className = "count-fade";
  await wait(400);
  el.className = "";
}

function flash() {
  const el = document.getElementById("flash");
  el.className = "do-flash";
  el.addEventListener("animationend", () => {
    el.className = "";
  }, { once: true });
}

function spawnSparks(targetEl) {
  const rect = targetEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const colors = ["#d63a7a", "#ff85c1", "#ffffff", "#ffb3d9", "#a02050", "#ffccdd"];

  for (let i = 0; i < 60; i += 1) {
    const spark = document.createElement("div");
    spark.className = "spark";
    const size = Math.random() * 10 + 3;
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 260 + 60;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    spark.style.cssText = [
      "left:" + centerX + "px",
      "top:" + centerY + "px",
      "width:" + size + "px",
      "height:" + size + "px",
      "background:" + colors[Math.floor(Math.random() * colors.length)]
    ].join(";");
    document.body.appendChild(spark);
    spark.animate([
      { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
      { transform: "translate(calc(-50% + " + tx + "px), calc(-50% + " + ty + "px)) scale(0)", opacity: 0 }
    ], {
      duration: Math.random() * 1000 + 500,
      delay: Math.random() * 250,
      easing: "cubic-bezier(0.1,0.8,0.6,1)",
      fill: "forwards"
    }).onfinish = () => spark.remove();
  }
}

async function showWord(id, hold) {
  const el = document.getElementById(id);
  el.classList.remove("word-in", "word-out");
  el.classList.add("word-in");
  await wait(hold);
  el.classList.add("word-out");
  await wait(450);
  el.classList.remove("word-in", "word-out");
}

async function showWordFinal(id) {
  const el = document.getElementById(id);
  el.classList.remove("word-in", "word-out");
  el.classList.add("word-in");
  await wait(600);
  spawnSparks(el);
  await wait(450);
  spawnSparks(el);
}

function revealSite() {
  document.body.classList.remove("intro-active");
  document.body.classList.add("site-ready");
  document.getElementById("introOverlay").classList.add("is-complete");
  playMusic();
}

async function runIntro() {
  await wait(700);
  await showCount("3");
  await wait(100);
  await showCount("2");
  await wait(100);
  await showCount("1");
  flash();
  await wait(320);
  document.getElementById("count").style.display = "none";
  await showWord("w1", 900);
  await wait(80);
  await showWord("w2", 900);
  await wait(80);
  await showWordFinal("w3");
  await wait(1400);
  revealSite();
}

window.addEventListener("load", runIntro, { once: true });

const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx = window.innerWidth / 2;
let my = window.innerHeight / 2;
let rx = mx;
let ry = my;

document.addEventListener("mousemove", (event) => {
  mx = event.clientX;
  my = event.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
});

function animateRing() {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animateRing);
}

animateRing();

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach((el, index) => {
  if (el.classList.contains("moment-item")) {
    el.style.transitionDelay = index * 0.08 + "s";
  }
  observer.observe(el);
});

const bgText = document.querySelector(".hero-bg-text");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (bgText) {
    bgText.style.transform = "translate(-50%, calc(-50% + " + y * 0.3 + "px))";
  }
});

document.addEventListener("pointerdown", () => {
  if (musicWanted) {
    playMusic();
  }
});
