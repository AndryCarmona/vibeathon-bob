import { useState } from 'react';
import YoutubePlayer from './YoutubePlayer';
import CustomUrlInput from './CustomUrlInput';
import { DEFAULT_RELAXATION_URL } from '../utils/constants';

/**
 * Panel de relajación guiada que se muestra durante los descansos.
 * Permite cargar el video por defecto o una URL personalizada.
 */
export default function BreakRelaxation() {
  const [videoUrl, setVideoUrl] = useState(DEFAULT_RELAXATION_URL);

  return (
    <div className="break-relaxation">
      <h2 className="break-relaxation__title">Tiempo de relajación 🌿</h2>
      <p className="break-relaxation__subtitle">
        Respira profundo y disfruta este momento.
      </p>

      <YoutubePlayer url={videoUrl} />

      <div className="break-relaxation__custom">
        <p className="break-relaxation__custom-label">
          ¿Tienes un video favorito? Cárgalo aquí:
        </p>
        <CustomUrlInput onSubmit={setVideoUrl} />
        {videoUrl !== DEFAULT_RELAXATION_URL && (
          <button
            className="btn btn-reset-video"
            onClick={() => setVideoUrl(DEFAULT_RELAXATION_URL)}
          >
            Volver al video por defecto
          </button>
        )}
      </div>
    </div>
  );
}
