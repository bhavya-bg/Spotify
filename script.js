console.log("Welcome to Modern Spotify Clone");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio();
let isPlaying = false;
let isShuffled = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let currentVolume = 50;

// DOM Elements
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let masterSongName = document.getElementById("masterSongName");
let masterSongArtist = document.getElementById("masterSongArtist");
let currentSongImage = document.getElementById("currentSongImage");
let miniAlbumArt = document.getElementById("miniAlbumArt");
let currentTime = document.getElementById("currentTime");
let totalTime = document.getElementById("totalTime");
let volumeSlider = document.getElementById("volumeSlider");
let currentSongTitle = document.getElementById("currentSongTitle");
let currentSongArtist = document.getElementById("currentSongArtist");

// Song Cards
let songCards = Array.from(document.getElementsByClassName("song-card"));

let songs = [
  {
    songName: "Warriyo - Mortals",
    artist: "NCS Release",
    filepath: "songs/1.mp3",
    coverPath: "covers/1.jpg",
  },
  {
    songName: "Cielo - Huma-Huma",
    artist: "NCS Release",
    filepath: "songs/2.mp3",
    coverPath: "covers/2.jpg",
  },
  {
    songName: "DEAF KEV - Invincible",
    artist: "NCS Release",
    filepath: "songs/3.mp3",
    coverPath: "covers/3.jpg",
  },
  {
    songName: "Different Heaven & EH!DE",
    artist: "NCS Release",
    filepath: "songs/4.mp3",
    coverPath: "covers/4.jpg",
  },
  {
    songName: "Janji - Heroes Tonight",
    artist: "NCS Release",
    filepath: "songs/5.mp3",
    coverPath: "covers/5.jpg",
  },
  {
    songName: "Rabba - Main Rahoon",
    artist: "Bollywood Hit",
    filepath: "songs/6.mp3",
    coverPath: "covers/6.jpg",
  },
  {
    songName: "Sakhiyaan",
    artist: "Maninder Buttar",
    filepath: "songs/7.mp3",
    coverPath: "covers/7.jpg",
  },
  {
    songName: "Bhula Dena",
    artist: "Aashiqui 2",
    filepath: "songs/8.mp3",
    coverPath: "covers/8.jpg",
  },
  {
    songName: "Tumhari Kasam",
    artist: "Romantic Hit",
    filepath: "songs/9.mp3",
    coverPath: "covers/9.jpg",
  },
  {
    songName: "Na Janna",
    artist: "Punjabi Hit",
    filepath: "songs/10.mp3",
    coverPath: "covers/10.jpg",
  },
];

// Initialize the app
function initializeApp() {
  // Set initial volume
  audioElement.volume = currentVolume / 100;
  volumeSlider.value = currentVolume;

  // Initialize first song
  loadSong(0);

  // Add event listeners
  addEventListeners();

  // Initialize UI
  updateUI();
}

// Load a specific song
function loadSong(index) {
  songIndex = index;
  audioElement.src = songs[songIndex].filepath;
  updateSongInfo();
  updateActiveCard();
}

// Update song information in UI
function updateSongInfo() {
  const song = songs[songIndex];
  masterSongName.innerText = song.songName;
  masterSongArtist.innerText = song.artist;
  currentSongTitle.innerText = song.songName;
  currentSongArtist.innerText = song.artist;
  currentSongImage.src = song.coverPath;
  miniAlbumArt.src = song.coverPath;
}

// Update active song card
function updateActiveCard() {
  // Remove active class from all cards
  songCards.forEach((card) => {
    card.classList.remove("playing");
    const visualizer = card.querySelector(".audio-visualizer");
    if (visualizer) visualizer.style.display = "none";
  });

  // Add active class to current card
  if (songCards[songIndex]) {
    songCards[songIndex].classList.add("playing");
    const visualizer = songCards[songIndex].querySelector(".audio-visualizer");
    if (visualizer && isPlaying) {
      visualizer.style.display = "flex";
    }
  }
}

// Play/Pause functionality
function togglePlay() {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    playAudio();
  } else {
    pauseAudio();
  }
}

function playAudio() {
  audioElement.play();
  isPlaying = true;
  masterPlay.innerHTML = '<i class="fas fa-pause-circle"></i>';

  // Show animations
  const playingAnimation = document.querySelector(".playing-animation");
  if (playingAnimation) playingAnimation.classList.add("active");

  // Show visualizer on active card
  updateActiveCard();

  // Add glow effect to current song image
  currentSongImage.classList.add("glow");
}

function pauseAudio() {
  audioElement.pause();
  isPlaying = false;
  masterPlay.innerHTML = '<i class="fas fa-play-circle"></i>';

  // Hide animations
  const playingAnimation = document.querySelector(".playing-animation");
  if (playingAnimation) playingAnimation.classList.remove("active");

  // Hide visualizers
  document.querySelectorAll(".audio-visualizer").forEach((viz) => {
    viz.style.display = "none";
  });

  // Remove glow effect
  currentSongImage.classList.remove("glow");
}

// Next song
function nextSong() {
  if (isShuffled) {
    songIndex = Math.floor(Math.random() * songs.length);
  } else {
    songIndex = (songIndex + 1) % songs.length;
  }
  loadSong(songIndex);
  if (isPlaying) {
    audioElement.play();
  }
}

// Previous song
function previousSong() {
  if (audioElement.currentTime > 3) {
    // If more than 3 seconds played, restart current song
    audioElement.currentTime = 0;
  } else {
    if (isShuffled) {
      songIndex = Math.floor(Math.random() * songs.length);
    } else {
      songIndex = songIndex === 0 ? songs.length - 1 : songIndex - 1;
    }
    loadSong(songIndex);
    if (isPlaying) {
      audioElement.play();
    }
  }
}

// Format time helper
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

// Update progress bar and time display
function updateProgress() {
  if (audioElement.duration) {
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    myProgressBar.value = progress;

    // Update progress fill
    const progressFill = document.querySelector(".progress-fill");
    if (progressFill) {
      progressFill.style.width = `${progress}%`;
    }

    // Update time displays
    currentTime.innerText = formatTime(audioElement.currentTime);
    totalTime.innerText = formatTime(audioElement.duration);
  }
}

// Seek functionality
function seek() {
  if (audioElement.duration) {
    audioElement.currentTime =
      (myProgressBar.value / 100) * audioElement.duration;
  }
}

// Volume control
function updateVolume() {
  currentVolume = volumeSlider.value;
  audioElement.volume = currentVolume / 100;
}

// Shuffle toggle
function toggleShuffle() {
  isShuffled = !isShuffled;
  const shuffleBtn = document.getElementById("shuffle");
  if (isShuffled) {
    shuffleBtn.classList.add("active");
    shuffleBtn.style.color = "#1db954";
  } else {
    shuffleBtn.classList.remove("active");
    shuffleBtn.style.color = "rgba(255, 255, 255, 0.7)";
  }
}

// Repeat toggle
function toggleRepeat() {
  repeatMode = (repeatMode + 1) % 3;
  const repeatBtn = document.getElementById("repeat");
  const icon = repeatBtn.querySelector("i");

  switch (repeatMode) {
    case 0: // No repeat
      repeatBtn.style.color = "rgba(255, 255, 255, 0.7)";
      icon.className = "fas fa-redo";
      break;
    case 1: // Repeat all
      repeatBtn.style.color = "#1db954";
      icon.className = "fas fa-redo";
      break;
    case 2: // Repeat one
      repeatBtn.style.color = "#1db954";
      icon.className = "fas fa-redo-alt";
      break;
  }
}

// Handle song end
function handleSongEnd() {
  if (repeatMode === 2) {
    // Repeat current song
    audioElement.currentTime = 0;
    audioElement.play();
  } else if (repeatMode === 1 || songIndex < songs.length - 1) {
    // Go to next song or loop playlist
    nextSong();
  } else {
    // Stop at end of playlist
    pauseAudio();
    songIndex = 0;
    loadSong(songIndex);
  }
}

// Like button functionality
function toggleLike() {
  const likeBtn = document.querySelector(".like-btn");
  const icon = likeBtn.querySelector("i");

  if (likeBtn.classList.contains("liked")) {
    likeBtn.classList.remove("liked");
    icon.className = "far fa-heart";
  } else {
    likeBtn.classList.add("liked");
    icon.className = "fas fa-heart";
  }
}

// Add all event listeners
function addEventListeners() {
  // Master play button
  masterPlay.addEventListener("click", togglePlay);

  // Progress bar
  audioElement.addEventListener("timeupdate", updateProgress);
  myProgressBar.addEventListener("input", seek);

  // Navigation buttons
  document.getElementById("next").addEventListener("click", nextSong);
  document.getElementById("previous").addEventListener("click", previousSong);

  // Control buttons
  document.getElementById("shuffle").addEventListener("click", toggleShuffle);
  document.getElementById("repeat").addEventListener("click", toggleRepeat);

  // Volume control
  volumeSlider.addEventListener("input", updateVolume);

  // Song end event
  audioElement.addEventListener("ended", handleSongEnd);

  // Like button
  document.querySelector(".like-btn").addEventListener("click", toggleLike);

  // Song cards click events
  songCards.forEach((card, index) => {
    const playBtn = card.querySelector(".play-btn");

    // Card click
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".play-overlay")) {
        loadSong(index);
        if (isPlaying) {
          audioElement.play();
        }
      }
    });

    // Play button click
    if (playBtn) {
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (songIndex === index && isPlaying) {
          pauseAudio();
        } else {
          loadSong(index);
          playAudio();
        }
      });
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    switch (e.code) {
      case "Space":
        e.preventDefault();
        togglePlay();
        break;
      case "ArrowRight":
        e.preventDefault();
        nextSong();
        break;
      case "ArrowLeft":
        e.preventDefault();
        previousSong();
        break;
      case "ArrowUp":
        e.preventDefault();
        volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
        updateVolume();
        break;
      case "ArrowDown":
        e.preventDefault();
        volumeSlider.value = Math.max(0, parseInt(volumeSlider.value) - 10);
        updateVolume();
        break;
    }
  });

  // Audio loading events
  audioElement.addEventListener("loadstart", () => {
    currentSongImage.classList.add("loading");
  });

  audioElement.addEventListener("canplay", () => {
    currentSongImage.classList.remove("loading");
  });

  audioElement.addEventListener("error", (e) => {
    console.error("Audio loading error:", e);
    currentSongTitle.innerText = "Error loading song";
    currentSongArtist.innerText = "Please check the file";
    currentSongImage.classList.remove("loading", "glow");
    pauseAudio();
  });
}

// Update UI elements
function updateUI() {
  // Add entrance animations
  setTimeout(() => {
    document.querySelector("nav").style.opacity = "1";
    document.querySelector("nav").style.transform = "translateY(0)";
  }, 100);

  setTimeout(() => {
    document.querySelector(".song-section").style.opacity = "1";
    document.querySelector(".song-section").style.transform = "translateX(0)";
  }, 300);

  setTimeout(() => {
    document.querySelector(".now-playing-section").style.opacity = "1";
    document.querySelector(".now-playing-section").style.transform =
      "translateX(0)";
  }, 500);

  setTimeout(() => {
    document.querySelector(".bottom-player").style.opacity = "1";
    document.querySelector(".bottom-player").style.transform = "translateY(0)";
  }, 700);
}

// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", initializeApp);

// Additional smooth animations and effects
function addVisualEffects() {
  // Animate progress bar on click
  myProgressBar.addEventListener("mousedown", () => {
    myProgressBar.classList.add("active");
  });

  myProgressBar.addEventListener("mouseup", () => {
    myProgressBar.classList.remove("active");
  });

  // Add ripple effect to buttons
  document.querySelectorAll(".control-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

// Call visual effects after DOM is loaded
document.addEventListener("DOMContentLoaded", addVisualEffects);
