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
  { title: "Song One",   year: 2024, album: "2277884262", track: "3799158289", minimal: true, color: "#256d8b", url: "https://hizafee.bandcamp.com/album/moscas-volantes" },
  { title: "Song Two",   year: 2026, track: "XXXXXXX", minimal: true, color: "#2a6fb8", url: "https://hizafee.bandcamp.com/track/song-two" },
  { title: "Song Three", year: 2026, track: "XXXXXXX", minimal: true, color: "#2f8f6b", url: "https://hizafee.bandcamp.com/track/song-three" },
  { title: "Song Four",  year: 2026, track: "XXXXXXX", minimal: true, color: "#7b4fa3", url: "https://hizafee.bandcamp.com/track/song-four" },
  { title: "Song Five",  year: 2026, track: "XXXXXXX", minimal: true, color: "#d4912a", url: "https://hizafee.bandcamp.com/track/song-five" },
  { title: "Song Six",   year: 2026, track: "XXXXXXX", minimal: true, color: "#2a8a93", url: "https://YOURNAME.bandcamp.com/track/song-six" }
];
 