const envelope = document.getElementById("envelope");
const hint = document.getElementById("tapHint");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let opened = false;
let musicStarted = false;

function startMusic() {
  if (!music || musicStarted) return;
  music.volume = 0.42;
  music.play().then(() => {
    musicStarted = true;
    musicToggle.classList.add("playing");
    musicToggle.querySelector(".music-label").textContent = "Music on";
  }).catch(() => {
    // Mobile browsers may require a user gesture. The envelope tap is the fallback.
    musicToggle.querySelector(".music-label").textContent = "Tap for music";
  });
}
function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      musicStarted = true;
      musicToggle.classList.add("playing");
      musicToggle.querySelector(".music-label").textContent = "Music on";
    }).catch(() => {
      musicToggle.querySelector(".music-label").textContent = "Add music";
    });
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    musicToggle.querySelector(".music-label").textContent = "Music off";
  }
}
musicToggle.addEventListener("click", toggleMusic);

function openEnvelope() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  hint.textContent = "Your little world is unfolding…";
  startMusic();
  setTimeout(() => {
    document.body.classList.add("unlocked");
    document.getElementById("hello").scrollIntoView({behavior:"smooth"});
    observeReveals();
  }, 850);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

// Try autoplay on initial load; if blocked, the envelope interaction starts it.
window.addEventListener("load", () => {
  music.volume = 0.42;
  music.play().then(() => {
    musicStarted = true;
    musicToggle.classList.add("playing");
    musicToggle.querySelector(".music-label").textContent = "Music on";
  }).catch(() => {
    musicToggle.querySelector(".music-label").textContent = "Tap for music";
  });
});

let observer;
function observeReveals() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.14, rootMargin:"0px 0px -35px 0px"});
  document.querySelectorAll(".unlocked .reveal").forEach(el => observer.observe(el));
}

const candles = [...document.querySelectorAll(".candle")];
const wishMessage = document.getElementById("wishMessage");
candles.forEach(candle => candle.addEventListener("click", () => {
  candle.classList.add("out");
  if (candles.every(c => c.classList.contains("out"))) {
    wishMessage.textContent = "Wish made! May this year be your loveliest one yet. ✨";
    confettiBurst();
  } else {
    wishMessage.textContent = `${candles.filter(c => c.classList.contains("out")).length} down… keep going, birthday girl!`;
  }
}));
function confettiBurst() {
  const colors = ["#e6c987","#f4eadb","#c9a45c","#a84d5b"];
  for (let i=0;i<42;i++) {
    const bit = document.createElement("span");
    bit.textContent = Math.random() > .5 ? "✦" : "•";
    bit.style.cssText = `position:fixed;z-index:60;left:${Math.random()*100}vw;top:-20px;color:${colors[i%colors.length]};font-size:${10+Math.random()*15}px;pointer-events:none;transition:transform ${1.4+Math.random()}s ease,opacity 1.8s ease`;
    document.body.appendChild(bit);
    requestAnimationFrame(() => { bit.style.transform = `translate(${(Math.random()-.5)*180}px,${window.innerHeight+80}px) rotate(${Math.random()*500}deg)`; bit.style.opacity = "0"; });
    setTimeout(() => bit.remove(), 2600);
  }
}
