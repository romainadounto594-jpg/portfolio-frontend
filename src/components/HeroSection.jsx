import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function HeroSection({ profile }) {
  const editorName = profile?.editor_name || 'ADJOVI Stachyst Roséusse';

  return (
    <section id="accueil" className="portfolio-hero">
      <div className="portfolio-shell portfolio-hero__inner">
        <motion.div
          className="portfolio-hero__copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <p className="portfolio-hero__eyebrow">
            Monteur vidéo & étalonneur
            {profile?.location && <span> · {profile.location}</span>}
          </p>
          <h1 className="portfolio-hero__title">
            Bonjour, je suis <span>{editorName}.</span>
          </h1>
          <p className="portfolio-hero__tagline">
            {profile?.tagline || 'Des histoires visuelles pensées pour marquer les esprits.'}
          </p>
          <p className="portfolio-hero__bio">
            {profile?.bio ||
              'Je façonne des histoires visuelles singulières, du premier cut à la dernière image.'}
          </p>
          <div className="portfolio-hero__actions">
            <a href="#realisations" className="portfolio-button portfolio-button--primary">
              Voir mes réalisations <ArrowRight size={16} />
            </a>
            <a href="#contact" className="portfolio-button portfolio-button--secondary">
              Me contacter
            </a>
          </div>
        </motion.div>

        <motion.div
          className="portfolio-hero__visual"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="portfolio-hero__image-frame">
            <div className="portfolio-hero__image-placeholder" aria-hidden="true">R</div>
            <img
              src="/photo%20de%20profil.jpeg"
              alt={editorName}
              fetchPriority="high"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
          </div>
          <p className="portfolio-hero__image-caption">
            Création visuelle · Bénin
          </p>
        </motion.div>

        <a href="#apropos" className="portfolio-hero__scroll" aria-label="Défiler vers À propos">
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}
