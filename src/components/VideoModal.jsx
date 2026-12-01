import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Calendar, Tag, AlertTriangle, ExternalLink } from 'lucide-react';
import { getYouTubeEmbedUrl } from '../utils/youtube';

export default function VideoModal({ isOpen, onClose, video }) {
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    setIframeError(false);
  }, [video]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const videoId = video?.youtube_video_id;
  const embedUrl = videoId ? getYouTubeEmbedUrl(videoId) : null;

  return (
    <AnimatePresence>
      {isOpen && video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/90 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#111A2D] border border-white/10 rounded-[18px] overflow-hidden shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#0B1120]/85 border border-white/15 text-[#EEF3FF] hover:bg-[#61A8FF] hover:text-[#071426] hover:border-[#61A8FF] transition-colors"
              aria-label="Fermer le lecteur vidéo"
            >
              <X className="w-5 h-5" />
            </button>

            {/* 16:9 YouTube Player */}
            <div className="relative w-full aspect-video bg-[#0B1120]">
              {embedUrl && !iframeError ? (
                <iframe
                  src={embedUrl}
                  title={video.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  onError={() => setIframeError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 gap-4">
                  <AlertTriangle className="w-10 h-10 text-[#61A8FF]" />
                  <p className="text-sm text-[#A7B3C9] max-w-md">
                    Cette vidéo ne peut pas être lue dans le lecteur intégré (vidéo privée, supprimée ou intégration désactivée).
                  </p>
                  {video.youtube_url && (
                    <a
                      href={video.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-[11px] bg-[#61A8FF] text-[#071426] text-sm font-semibold"
                    >
                      Ouvrir sur YouTube <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Project Metadata */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-[#A7B3C9]">
                {video.category?.name && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[7px] bg-[#61A8FF]/15 text-[#8CC4FF] font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    {video.category.name}
                  </span>
                )}
                {video.project_date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#61A8FF]" />
                    {new Date(video.project_date).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#EEF3FF] tracking-tight">
                {video.title}
              </h3>

              {video.description && (
                <p className="text-[#A7B3C9] leading-relaxed text-sm sm:text-base whitespace-pre-line">
                  {video.description}
                </p>
              )}

              {video.youtube_url && (
                <div className="pt-2 flex justify-end">
                  <a
                    href={video.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#A7B3C9] hover:text-[#61A8FF] transition-colors"
                  >
                    Problème de lecture ? Voir sur YouTube <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
