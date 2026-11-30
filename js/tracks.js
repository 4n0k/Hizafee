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
    { label: "Instagram", url: "#" },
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
  { title: "Epílogo",   year: 2024, album: "2277884262", track: "861670241", minimal: true, color: "#171e24", url: "https://hizafee.bandcamp.com/track/ep-logo" }
];
 