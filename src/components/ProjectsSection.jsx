import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Star, Loader2 } from 'lucide-react';
import api from '../services/api';

export default function ProjectsSection({ categories, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [projects, setProjects] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchProjects = async (categorySlug, page = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    try {
      const { data } = await api.get('/public/projects', {
        params: { category: categorySlug, page, per_page: 6 },
      });
      setProjects((prev) => (append ? [...prev, ...data.data] : data.data));
      setMeta(data.meta);
    } catch (err) {
      console.error('Erreur chargement projets:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchProjects(activeCategory, 1, false);
  }, [activeCategory]);

  const handleLoadMore = () => {
    if (meta.current_page < meta.last_page) {
      fetchProjects(activeCategory, meta.current_page + 1, true);
    }
  };

  return (
    <section id="realisations" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5">
        {/* Section Head */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-[650px] mb-8"
        >
          <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
            Réalisations
          </span>
          <h2 className="mt-2 mb-2.5 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
            Projets sélectionnés
          </h2>
          <p className="text-[#A7B3C9] text-sm sm:text-base">
            Cliquez sur une réalisation pour visionner la vidéo directement dans le lecteur intégré.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-9">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 rounded-[9px] text-[0.88rem] font-medium border transition-all ${
              activeCategory === 'all'
                ? 'bg-[#61A8FF] text-[#071426] border-[#61A8FF] font-semibold'
                : 'bg-[#61A8FF]/[0.07] border-[#61A8FF]/[0.22] text-[#C7DDFA] hover:border-[#61A8FF]'
            }`}
          >
            Tout
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-3.5 py-2 rounded-[9px] text-[0.88rem] font-medium border transition-all ${
                activeCategory === cat.slug
                  ? 'bg-[#61A8FF] text-[#071426] border-[#61A8FF] font-semibold'
                  : 'bg-[#61A8FF]/[0.07] border-[#61A8FF]/[0.22] text-[#C7DDFA] hover:border-[#61A8FF]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 2-Column Project Grid (matching reference) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-[18px] bg-[#111A2D] border border-white/10 overflow-hidden animate-pulse">
                <div className="aspect-[16/10] bg-[#172239]" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-24 bg-[#172239] rounded" />
                  <div className="h-6 w-3/4 bg-[#172239] rounded" />
                  <div className="h-4 w-full bg-[#172239] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center rounded-[18px] bg-[#111A2D] border border-white/10 text-[#A7B3C9]">
            Aucune réalisation publiée dans cette catégorie pour le moment.
          </div>
        ) : (
          <>
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {projects.map((project, index) => (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && onSelectProject(project)}
                    className="group cursor-pointer flex flex-col overflow-hidden rounded-[18px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/45 transition-colors shadow-lg"
                  >
                    {/* 16:10 Fixed Visual Frame */}
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#162A48] to-[#101A2C] border-b border-white/10">
                      <img
                        src={project.thumbnail_url}
                        alt={project.title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.hidden = true;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-[#0B1120]/30 group-hover:bg-[#0B1120]/15 transition-colors" />

                      {project.featured && (
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-[#61A8FF] text-[#071426] text-[11px] font-bold uppercase tracking-wider">
                          <Star className="w-3 h-3 fill-current" />
                          À la une
                        </span>
                      )}

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-[#0B1120]/80 border border-[#61A8FF]/40 text-[#EEF3FF] flex items-center justify-center group-hover:bg-[#61A8FF] group-hover:text-[#071426] group-hover:scale-110 transition-all duration-300 shadow-lg">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        {project.category?.name && (
                          <span className="inline-block px-2.5 py-0.5 rounded-[6px] bg-[#61A8FF]/[0.08] border border-[#61A8FF]/20 text-[#8CC4FF] text-[0.78rem] font-semibold">
                            {project.category.name}
                          </span>
                        )}
                        <h3 className="text-xl font-bold text-[#EEF3FF] group-hover:text-[#61A8FF] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#A7B3C9] line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {meta.current_page < meta.last_page && (
              <div className="mt-10 flex justify-center">
                <motion.button
                  whileHover={{ y: -2 }}
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[11px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/55 text-[#EEF3FF] text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {loadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
                  Voir plus de réalisations
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
