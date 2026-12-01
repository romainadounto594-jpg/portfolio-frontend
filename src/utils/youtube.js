export function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (trimmed.includes('<') || trimmed.includes('>')) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^(www\.|m\.)/, '').toLowerCase();
    if (!['youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)) {
      return null;
    }

    let videoId = null;
    if (host === 'youtu.be') {
      const segments = parsed.pathname.split('/').filter(Boolean);
      videoId = segments[0] || null;
    } else {
      const vParam = parsed.searchParams.get('v');
      if (vParam) {
        videoId = vParam;
      } else {
        const match = parsed.pathname.match(/^\/(shorts|embed|v|live)\/([a-zA-Z0-9_-]{11})/);
        if (match) {
          videoId = match[2];
        }
      }
    }

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

export function getYouTubeEmbedUrl(videoId) {
  if (!videoId) return '';
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`;
}

export function getYouTubeThumbnailUrl(videoId) {
  if (!videoId) return '';
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}
