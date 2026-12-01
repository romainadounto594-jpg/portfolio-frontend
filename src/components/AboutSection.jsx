import { motion } from 'framer-motion';

export default function AboutSection({ profile }) {
  if (!profile) return null;

  const specialties = Array.isArray(profile.specialties) ? profile.specialties : [];

  return (
    <section id="apropos" className="portfolio-section">
      <div className="portfolio-shell">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="portfolio-section__heading"
        >
          <span className="portfolio-section__eyebrow">Mon parcours</span>
          <h2>À propos</h2>
        </motion.div>

        <div className="portfolio-about">
          <motion.div
            className="portfolio-about__story"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            {profile.bio && <p>{profile.bio}</p>}
            {profile.background && <p>{profile.background}</p>}
            {profile.philosophy && <p className="portfolio-about__quote">« {profile.philosophy} »</p>}
            {specialties.length > 0 && (
              <div className="portfolio-chips" aria-label="Spécialités">
                {specialties.map((specialty) => (
                  <span key={specialty}>{specialty}</span>
                ))}
              </div>
            )}
          </motion.div>

          <motion.ul
            className="portfolio-about__details"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <li>
              <span>Nom</span>
              <strong>{profile.editor_name}</strong>
            </li>
            {profile.location && (
              <li>
                <span>Localisation</span>
                <strong>{profile.location}</strong>
              </li>
            )}
            {profile.whatsapp && (
              <li>
                <span>WhatsApp</span>
                <a
                  href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.whatsapp}
                </a>
              </li>
            )}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
