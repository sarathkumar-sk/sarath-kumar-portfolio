/** Pull the 11-character video ID out of any common YouTube link, or a bare ID. */
export const youtubeId = (link: string): string | null => {
  const match = link.trim().match(/^(?:.*(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/))?([\w-]{11})(?:[?&#/].*)?$/);
  return match ? match[1] : null;
};

/** Embed URL that starts straight away. Browsers only allow autoplay when muted. */
export const youtubeEmbedUrl = (link: string): string | null => {
  const id = youtubeId(link);
  // `loop` only works on a single video when it is also named as the playlist.
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0`
    : null;
};
