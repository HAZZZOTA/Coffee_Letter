const intro = document.getElementById("intro");
const brewButton = document.getElementById("brewButton");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const vlogLink = document.getElementById("vlogLink");
const linkNote = document.getElementById("linkNote");

let hasStarted = false;

function updateMusicControl(isPlaying) {
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicLabel.textContent = isPlaying ? "PAUSE MUSIC" : "PLAY MUSIC";
}

async function startMusic() {
  try {
    await music.play();
    updateMusicControl(true);
  } catch (error) {
    // The site still opens if the audio file has not been added yet.
    updateMusicControl(false);
    musicLabel.textContent = "MUSIC UNAVAILABLE";
    console.info("Add assets/bgmusic.mp3 to enable background music.");
  }
}

brewButton.addEventListener("click", async () => {
  if (hasStarted) return;
  hasStarted = true;
  document.body.classList.remove("locked");
  intro.classList.add("is-gone");
  await startMusic();
  window.setTimeout(() => intro.remove(), 1100);
});

musicToggle.addEventListener("click", async () => {
  if (!hasStarted) {
    // Music is intentionally not started before the opening interaction.
    return;
  }
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    updateMusicControl(false);
  }
});

music.addEventListener("ended", () => updateMusicControl(false));
music.addEventListener("error", () => {
  if (hasStarted) {
    musicLabel.textContent = "ADD BGM FILE";
    updateMusicControl(false);
  }
});

// Reveal each letter passage and polaroid as it enters the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Add your unlisted YouTube URL here when it is ready.
const YOUTUBE_UNLISTED_URL = "https://youtu.be/iKF_iRqnFVU";
if (YOUTUBE_UNLISTED_URL.trim()) {
  vlogLink.href = YOUTUBE_UNLISTED_URL;
  vlogLink.removeAttribute("aria-disabled");
  linkNote.textContent = "A LITTLE VIDEO FROM THAT UNEXPECTED ADVENTURE";
  vlogLink.addEventListener("click", (event) => {
    if (!YOUTUBE_UNLISTED_URL.trim()) event.preventDefault();
  });
} else {
  vlogLink.addEventListener("click", (event) => {
    event.preventDefault();
    linkNote.textContent = "THE YOUTUBE LINK HASN'T BEEN ADDED YET";
  });
}
