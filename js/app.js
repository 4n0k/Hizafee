(() => {
  const $ = (id) => document.getElementById(id);
  const audio = $("audio"), grid = $("grid"), player = $("player");
  let current = -1;

  const fmt = (s) => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

  // Header, links, footer
  document.title = SITE.artist + " | " + SITE.tagline;
  $("artist").textContent = SITE.artist;
  $("tagline").textContent = SITE.tagline;
  $("links").innerHTML = SITE.links.map(l => `<a href="${l.url}">${l.label}</a>`).join("");
  $("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.artist;

  const themeBtn = $("theme");
  const paintTheme = (light) => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    themeBtn.innerHTML = light ? "&#9790;" : "&#9728;";
  };
  paintTheme(document.documentElement.dataset.theme === "light");
  themeBtn.onclick = () => {
    const light = document.documentElement.dataset.theme !== "light";
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
    paintTheme(light);
  };

  // Grid
  grid.innerHTML = TRACKS.map((t, i) => `
    <li class="card" data-i="${i}">
      <button class="cover" aria-label="Play ${t.title}">
        <img src="${t.cover}" alt="Cover of ${t.title}" loading="lazy">
        <span class="badge">&#9654;</span>
      </button>
      <div class="meta">
        <h2>${t.title}</h2>
        <p>${t.year} · <a href="${t.file}" download>Download</a></p>
      </div>
    </li>`).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card && e.target.closest(".cover")) play(+card.dataset.i);
  });

  function mark() {
    document.querySelectorAll(".card").forEach((c, i) => {
      c.classList.toggle("on", i === current);
      c.querySelector(".badge").innerHTML = i === current && !audio.paused ? "&#10074;&#10074;" : "&#9654;";
    });
    $("p-play").innerHTML = audio.paused ? "&#9654;" : "&#10074;&#10074;";
  }

  function play(i) {
    if (i === current) { audio.paused ? audio.play() : audio.pause(); return; }
    current = i;
    const t = TRACKS[i];
    audio.src = t.file;
    $("p-title").textContent = t.title;
    $("p-cover").src = t.cover;
    player.hidden = false;
    document.body.classList.add("has-player");
    audio.play();
  }

  $("p-play").onclick = () => current < 0 ? play(0) : (audio.paused ? audio.play() : audio.pause());
  $("p-next").onclick = () => play((current + 1) % TRACKS.length);
  $("p-prev").onclick = () => play((current - 1 + TRACKS.length) % TRACKS.length);
  audio.onended = () => $("p-next").click();
  audio.onplay = audio.onpause = mark;
  audio.ontimeupdate = () => {
    if (audio.duration) $("p-seek").value = (audio.currentTime / audio.duration) * 100;
    $("p-time").textContent = fmt(audio.currentTime);
  };
  $("p-seek").oninput = (e) => { if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; };
})();
