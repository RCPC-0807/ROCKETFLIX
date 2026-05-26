
const videos = [
  {
    title: "YouTube Example",
    platform: "youtube",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    title: "Weverse Example",
    platform: "weverse",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    url: "https://weverse.io/"
  }
];

const row = document.getElementById("videoRow");
const modal = document.getElementById("modal");
const player = document.getElementById("player");
const closeBtn = document.getElementById("closeBtn");

videos.forEach(video => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${video.thumbnail}" alt="${video.title}">
    <div class="card-content">
      <h3>${video.title}</h3>
      <p class="platform">${video.platform.toUpperCase()}</p>
    </div>
  `;

  card.addEventListener("click", () => {
    if (video.platform === "youtube") {
      player.src = video.videoUrl;
      modal.classList.remove("hidden");
    } else {
      window.open(video.url, "_blank");
    }
  });

  row.appendChild(card);
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  player.src = "";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    player.src = "";
  }
});
