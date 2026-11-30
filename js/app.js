(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const bg = $("bg"), songs = $("songs"), hero = $("hero");
  const PALETTE = ["#c8453b", "#2a6fb8", "#2f8f6b", "#7b4fa3", "#d4912a", "#2a8a93"];

  // Title, footer
  document.title = SITE.artist + " | " + SITE.tagline;
  $("artist").textContent = SITE.artist;
  $("links").innerHTML = SITE.links.map(l => `<a href="${l.url}">${l.label}</a>`).join("");
  $("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.artist;

  // Colors: text turns white or dark depending on the background
  const hex = (c) => c.replace("#", "");
  const textFor = (c) => {
    let h = hex(c); if (h.length === 3) h = h.replace(/./g, (m) => m + m);
    const n = parseInt(h, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#14161f" : "#ffffff";
  };
  const setScene = (color) => {
    bg.style.backgroundColor = color;
    root.style.setProperty("--fg", textFor(color));
  };

  // Bandcamp embed
  const isId = (v) => /^\d+$/.test(String(v || ""));
  const embedSrc = (t, color) =>
    "https://bandcamp.com/EmbeddedPlayer/"
    + (t.album ? `album=${t.album}/` : "")
    + `size=large/bgcol=${hex(color)}/linkcol=${hex(textFor(color))}/`
    + (t.minimal ? "minimal=true/" : "tracklist=false/artwork=small/")
    + (t.track && isId(t.track) ? `track=${t.track}/` : "")
    + "transparent=true/";

  // One full-screen section per song
  songs.innerHTML = TRACKS.map((t, i) => {
    const color = t.color || PALETTE[i % PALETTE.length];
    const player = isId(t.album || t.track)
      ? `<iframe class="${t.minimal ? "sq" : ""}" title="${t.title}" loading="lazy" seamless src="${embedSrc(t, color)}"></iframe>`
      : `<div class="empty">Add the Bandcamp ID in js/tracks.js</div>`;
    return `
    <section class="song" data-color="${color}" aria-label="${t.title}">
      <div class="inner reveal">
        ${player}
        <h2>${t.title}</h2>
        <p>${t.year}${t.url ? ` · <a href="${t.url}" target="_blank" rel="noopener">Bandcamp</a>` : ""}</p>
      </div>
    </section>`;
  }).join("");

  // Change the background when a section reaches the middle of the screen
  hero.dataset.color = SITE.color;
  setScene(SITE.color);
  const scenes = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setScene(e.target.dataset.color); });
  }, { rootMargin: "-50% 0px -50% 0px" });
  scenes.observe(hero);
  document.querySelectorAll(".song").forEach((s) => scenes.observe(s));

  // Fade/slide in each song once
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
})();
