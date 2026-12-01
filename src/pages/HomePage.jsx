import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import ProcessSection from '../components/ProcessSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import VideoModal from '../components/VideoModal';

export default function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    let mounted = true;
    api
      .get('/public/portfolio')
      .then((res) => {
        if (!mounted) return;
        setData(res.data);
        const site = res.data.site_settings;
        if (site?.meta_title) {
          document.title = site.meta_title;
        }
        if (site?.meta_description) {
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', site.meta_description);
        }
        if (site?.favicon_url) {
          const iconLink = document.querySelector('link[rel="icon"]');
          if (iconLink) iconLink.setAttribute('href', site.favicon_url);
        }
      })
      .catch(() => {
        if (mounted) {
          setError('Impossible de charger les données du portfolio. Vérifiez que le backend Laravel est démarré.');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const profile = data?.profile
    ? {
        ...data.profile,
        bio: data.profile.bio
          ?.replace(/\s+depuis\s+(?:plus\s+de\s+)?7\s+ans(?:\s+d['’]expérience)?/gi, '')
          .replace(/\s+,/g, ',')
          .replace(/\s{2,}/g, ' ')
          .trim(),
      }
    : null;

  if (loading) {
    return (
      <div className="portfolio-redesign min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-[#61A8FF] animate-spin" />
          <p className="text-xs uppercase tracking-[0.2em] text-[#A7B3C9]">Chargement...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="portfolio-redesign min-h-screen flex items-center justify-center px-4 text-center">
        <div className="max-w-md space-y-4 p-8 rounded-[18px] bg-[#111A2D] border border-white/10">
          <p className="text-[#61A8FF] font-semibold">Erreur de connexion API</p>
          <p className="text-sm text-[#A7B3C9]">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-[11px] bg-[#61A8FF] text-[#071426] text-sm font-semibold"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-redesign min-h-screen">
      <Navbar siteSettings={data?.site_settings} editorName={profile?.editor_name} />

      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <SkillsSection skills={data?.skills || []} software={data?.software || []} />
        <ProjectsSection
          categories={data?.categories || []}
          onSelectProject={(project) => setActiveVideo(project)}
        />
        <ProcessSection />
        <TestimonialsSection testimonials={data?.testimonials || []} />
        <ContactSection siteSettings={data?.site_settings} profile={profile} />
      </main>

      <Footer siteSettings={data?.site_settings} profile={profile} />

      <VideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        video={activeVideo}
      />
    </div>
  );
}
