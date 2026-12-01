// EDIT THIS FILE. Songs are played by Bandcamp embeds.
// For each song: Bandcamp > open the track > Share/Embed > Embed this track,
// then copy the number after "track=" into "track" below.
// "album" + "track" together = one track of an album; "album" alone = whole album.
// "minimal: true" = big square player (cover + play button only).
// "color" = background color of that song's screen (optional).

const SITE = {
  color: "#ffffff",   // landing page background
  artist: "Hizafee",
  tagline: "Lo-fi indie songs",
  links: [
    { label: "Instagram", url: "https://www.instagram.com/hizafee/" },
    { label: "Bandcamp",  url: "https://hizafee.bandcamp.com" },
    { label: "Obrigado, mãe 💛",     url: "da" }
  ]
};

const TRACKS = [
  { title: "Setnalov Sacsom",   year: 2024, album: "2277884262", track: "3799158289", minimal: true, color: "#256d8b", url: "https://hizafee.bandcamp.com/album/moscas-volantes" },
  { title: "NUBES",   year: 2024, album: "2277884262", track: "443781035", minimal: true, color: "#5d97ab", url: "https://hizafee.bandcamp.com/track/nubes" },
  { title: "Tertúlia 16", year: 2024, album: "2277884262", track: "3043865976", minimal: true, color: "#0d1229", url: "https://hizafee.bandcamp.com/track/tert-lia-16" },
  { title: "1998",  year: 2025, album: "2277884262", track: "625284954", minimal: true, color: "#23475f", url: "https://hizafee.bandcamp.com/track/1998" },
  { title: "Serendipidade de um Ósculo",  year: 2025, album: "2277884262", track: "1790964663", minimal: true, color: "#fd6746", url: "https://hizafee.bandcamp.com/track/serendipidade-de-um-sculo" },
  { title: "Epílogo",   year: 2024, album: "2277884262", track: "861670241", minimal: true, color: "#171e24", url: "https://hizafee.bandcamp.com/track/ep-logo" },

  // Tracks 7–11 (replace placeholders with your new Bandcamp IDs, titles, years, and colors)
  { title: "HIJK",  year: 2025, album: "2277884262", track: "2834683939", minimal: true, color: "#6e5a56", url: "https://hizafee.bandcamp.com/track/hijk" },
  { title: "InÓCUA",  year: 2025, album: "2277884262", track: "570160660", minimal: true, color: "#7ba2cd", url: "https://hizafee.bandcamp.com/track/in-cua-para-lucas" },
  { title: "1",  year: 2025, album: "2277884262", track: "894436252", minimal: true, color: "#7191c4", url: "https://hizafee.bandcamp.com/track/1" },
  { title: "Uhum", year: 2025, album: "2277884262", track: "1117186708", minimal: true, color: "#ffffff", url: "https://hizafee.bandcamp.com/track/uhum" },
  { title: "Track 11", year: 2025, album: "2277884262", track: "", minimal: true, color: "#465362", url: "" }
];