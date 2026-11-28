/**
 * Extrae el videoId de una URL de YouTube en sus formatos comunes:
 *  - https://www.youtube.com/watch?v=VIDEO_ID
 *  - https://youtu.be/VIDEO_ID
 *  - https://www.youtube.com/embed/VIDEO_ID
 *
 * @param {string} url
 * @returns {string|null} videoId o null si no se reconoce
 */
function extractVideoId(url) {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname === 'www.youtube.com' ||
      parsed.hostname === 'youtube.com'
    ) {
      return parsed.searchParams.get('v') ?? parsed.pathname.split('/').pop();
    }
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.slice(1);
    }
  } catch {
    // URL inválida
  }
  return null;
}

/**
 * Renderiza un iframe embed de YouTube.
 *
 * @param {{ url: string }} props
 */
export default function YoutubePlayer({ url }) {
  const videoId = extractVideoId(url);

  if (!videoId) {
    return (
      <p className="youtube-player-error">
        URL de YouTube no válida.
      </p>
    );
  }

  return (
    <div className="youtube-player">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        title="Relajación guiada"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
