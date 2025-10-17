// 🎬 Background video playlist
const videoFiles = [
  { title: "Kodack Black - Closure", path: "Media/.MP4/Kodack Black- Closure - Copy.mp4" },
  { title: "Playboi Carti - Sky", path: "Media/.MP4/Playboi Carti Sky.mp4" },
  { title: "Yeat - Monëy So Big", path: "Media/.MP4/Yeat Money So Big.mp4" },
  { title: "Lil Uzi Vert - XO Tour Llif3", path: "Media/.MP4/Lil Uzi XO.mp4" },
  { title: "Juice WRLD - Lucid Dreams", path: "Media/.MP4/Juice WRLD Lucid Dreams.mp4" },
  { title: "Ski Mask - Catch Me Outside", path: "Media/.MP4/Ski Mask Catch Me.mp4" },
  { title: "Tyler, The Creator - EARFQUAKE", path: "Media/.MP4/Tyler EARFQUAKE.mp4" },
  { title: "BTD Spectre - Shovel And A Blank Face", path: "Media/.MP4/BTD Shovel.mp4" },
  { title: "Ian - Oh Ok (xxl freestyle)", path: "Media/.MP4/Ian XXL.mp4" },
  { title: "Mario Judah - Afraid of Love", path: "Media/.MP4/MarioJudah - AOL.mp4" },
  { title: "Joji - PIXELATED KISSES", path: "Media/.MP4/Joji - PIXELATED KISSES.mp4" },
  { title: "Jace! - Goose Creek (OFFICIAL VIDEO)", path: "Media/.MP4/Jace! - GC.mp4" }
];

let currentVideo = 0;
const videoElement = document.getElementById("bg-video");
const videoList = document.getElementById("video-list");
const nowPlaying = document.getElementById("now-playing");

// Load first video muted
videoElement.src = videoFiles[currentVideo].path;
videoElement.volume = 0.5;
videoElement.load();
videoElement.play();
nowPlaying.textContent = `Now Playing: ${videoFiles[currentVideo].title}`;

// Loop through videos endlessly
videoElement.addEventListener("ended", () => {
  currentVideo = (currentVideo + 1) % videoFiles.length;
  videoElement.src = videoFiles[currentVideo].path;
  videoElement.load();
  videoElement.play();
  nowPlaying.textContent = `Now Playing: ${videoFiles[currentVideo].title}`;
});

// Enable audio after user clicks
document.getElementById("start-audio").addEventListener("click", () => {
  videoElement.muted = false;
  videoElement.play();
});

// Volume slider
document.getElementById("volume-slider").addEventListener("input", e => {
  videoElement.volume = parseFloat(e.target.value);
});

// Populate video library
videoFiles.forEach((video, index) => {
  const item = document.createElement("li");
  item.textContent = `▶ ${video.title}`;
  item.addEventListener("click", () => {
    currentVideo = index;
    videoElement.src = video.path;
    videoElement.load();
    videoElement.play();
    nowPlaying.textContent = `Now Playing: ${video.title}`;
  });
  videoList.appendChild(item);
});

// 👥 Crew profiles
const profiles = [
  {
    name: "Tax",
    bio: "CodeMaster and ChickMagnet.",
    img: "Media/.gif/download (6).gif",
    links: {
      github: "https://github.com/monkeymen509-ai",
      instagram: "https://instagram.com/monkeymen509",
      discord: "https://discord.com/users/487688218855079957",
      spotify: "https://open.spotify.com/playlist/0IGopvQ06TBJgbPdcrCYy6"
    }
  },
  {
    name: "Demon",
    bio: "Gamer and Discord enthusiast.",
    img: "Media/.gif/Devilman Crybaby.gif",
    links: {
      github: "https://github.com/monkeymen509-ai",
      instagram: "https://instagram.com/monkeymen509",
      discord: "https://discord.com/users/487688218855079957",
      spotify: "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd"
    }
  },
  {
    name: "VNGFL",
    bio: "New Coder and a Wanderer.",
    img: "Media/.gif/chikwgun.gif",
    links: {
      github: "https://github.com/monkeymen509-ai",
      instagram: "https://instagram.com/monkeymen509",
      discord: "https://discord.com/users/487688218855079957",
      spotify: "https://open.spotify.com/playlist/0IGopvQ06TBJgbPdcrCYy6"
    }
  },
  {
    name: "Cayo",
    bio: "It's too late for me. But it's not late for him.",
    img: "Media/.gif/Cayo.gif",
    links: {
      github: "https://github.com/monkeymen509-ai",
      instagram: "https://instagram.com/cayo",
      discord: "https://discord.com/users/487688218855079957",
      spotify: "https://open.spotify.com/playlist/37i9dQZF1DWY4xHQp97fN6"
    }
  },
  {
    name: "Frank",
    bio: "He ain't gonna jump no morrrrre",
    img: "Media/.gif/frank trooper.gif",
    links: {
      github: "https://github.com/monkeymen509-ai",
      instagram: "https://instagram.com/monkeymen509",
      discord: "https://discord.com/users/487688218855079957",
      spotify: "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd"
    }
  }
];

// 🧠 Render profiles
const container = document.getElementById("profiles");

function renderProfiles(list) {
  container.innerHTML = "";
  list.forEach(profile => {
    const card = document.createElement("div");
    card.className = "profile-card";

    card.innerHTML = `
      <img src="${profile.img}" alt="${profile.name}" class="profile-img">
      <h2>${profile.name}</h2>
      <p>${profile.bio}</p>
    `;

    if (profile.links) {
      const linksDiv = document.createElement("div");
      linksDiv.className = "profile-links";

      for (const [platform, url] of Object.entries(profile.links)) {
        const icon = platform === "spotify" ? "🎵" :
                    platform === "github" ? "💻" :
                    platform === "instagram" ? "📸" :
                    platform === "discord" ? "💬" : "🔗";

        linksDiv.innerHTML += `<a href="${url}" target="_blank">${icon} ${platform}</a><br>`;
      }

      card.appendChild(linksDiv);
    }

    container.appendChild(card);
  });
}

// 🔍 Live search
document.getElementById("search").addEventListener("input", e => {
  const term = e.target.value.toLowerCase();
  const filtered = profiles.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.bio.toLowerCase().includes(term)
  );
  renderProfiles(filtered);
});

// 🚀 Initial render
renderProfiles(profiles);