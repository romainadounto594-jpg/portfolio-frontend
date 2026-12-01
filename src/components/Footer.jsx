import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { YoutubeIcon, InstagramIcon, FacebookIcon } from './SocialIcons';
import { PORTFOLIO_EMAIL } from '../utils/constants';

export default function Footer({ siteSettings, profile }) {
  const brandName = siteSettings?.portfolio_name || profile?.editor_name || 'ROSÉUSSE';
  const email = PORTFOLIO_EMAIL;
  const whatsapp = siteSettings?.whatsapp || profile?.whatsapp || '+2290157749084';
  const socials = { ...(profile?.social_links || {}), ...(siteSettings?.social_links || {}) };
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1120] border-t border-white/10 py-12">
      <div className="max-w-[1120px] mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-3">
            <a href="#accueil" className="inline-flex items-center gap-2 font-display font-bold text-lg tracking-[-0.03em] text-[#EEF3FF]">
              {siteSettings?.logo_url ? (
                <img src={siteSettings.logo_url} alt={brandName} className="h-7 w-auto" />
              ) : null}
              <span>
                {brandName}
                <span className="text-[#61A8FF]">.</span>
              </span>
            </a>
            <p className="text-sm text-[#A7B3C9] max-w-xs leading-relaxed">
              {profile?.tagline || 'Montage vidéo, étalonnage et direction artistique audiovisuelle.'}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[#A7B3C9] font-semibold mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#A7B3C9]">
              <li><a href="#accueil" className="hover:text-[#EEF3FF] transition-colors">Accueil</a></li>
              <li><a href="#apropos" className="hover:text-[#EEF3FF] transition-colors">À propos</a></li>
              <li><a href="#competences" className="hover:text-[#EEF3FF] transition-colors">Compétences</a></li>
              <li><a href="#realisations" className="hover:text-[#EEF3FF] transition-colors">Réalisations</a></li>
              <li><a href="#contact" className="hover:text-[#EEF3FF] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#A7B3C9] font-semibold">
              Coordonnées & Réseaux
            </p>
            <div className="space-y-2 text-sm text-[#A7B3C9]">
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-[#61A8FF] transition-colors">
                <Mail className="w-4 h-4 text-[#61A8FF]" /> {email}
              </a>
              <a
                href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#61A8FF] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#61A8FF]" /> {whatsapp}
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {socials.youtube && (
                <a href={socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="p-2 rounded-[9px] bg-[#111A2D] border border-white/10 text-[#A7B3C9] hover:text-[#61A8FF] hover:border-[#61A8FF] transition-colors">
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              )}
              {socials.instagram && (
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-[9px] bg-[#111A2D] border border-white/10 text-[#A7B3C9] hover:text-[#61A8FF] hover:border-[#61A8FF] transition-colors">
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              {socials.facebook && (
                <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 rounded-[9px] bg-[#111A2D] border border-white/10 text-[#A7B3C9] hover:text-[#61A8FF] hover:border-[#61A8FF] transition-colors">
                  <FacebookIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7B3C9]">
          <p>© {year} {profile?.editor_name || brandName}. Tous droits réservés.</p>
          <Link to="/admin" className="hover:text-[#61A8FF] transition-colors">
            Espace administrateur
          </Link>
        </div>
      </div>
    </footer>
  );
}
