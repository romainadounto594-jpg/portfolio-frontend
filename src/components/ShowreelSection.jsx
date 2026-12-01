import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function ShowreelSection({ profile, onOpenShowreel }) {
  if (!profile?.showreel_youtube_video_id) return null;

  return (
    <section id="showreel" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-[650px] mb-9"
        >
          <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
            Showreel
          </span>
          <h2 className="mt-2 mb-2.5 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
            {profile.showreel_title || 'Bande Démo Officielle'}
          </h2>
          {profile.showreel_description && (
            <p className="text-[#A7B3C9] text-sm sm:text-base">{profile.showreel_description}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          onClick={onOpenShowreel}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onOpenShowreel()}
          className="group relative aspect-video w-full rounded-[18px] overflow-hidden bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/50 cursor-pointer shadow-2xl transition-colors"
        >
          {profile.showreel_thumbnail_url && (
            <img
              src={profile.showreel_thumbnail_url}
              alt={profile.showreel_title || 'Showreel'}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-[#0B1120]/25 to-transparent" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5">
            <motion.div
              whileHover={{ scale: 1.12 }}
              className="w-20 h-20 rounded-full bg-[#61A8FF] text-[#071426] flex items-center justify-center shadow-[0_0_45px_rgba(97,168,255,0.55)]"
            >
              <Play className="w-8 h-8 fill-current ml-1" />
            </motion.div>
            <span className="px-4 py-1.5 rounded-[9px] bg-[#111A2D]/90 border border-[#61A8FF]/30 text-xs font-semibold tracking-wider uppercase text-[#8CC4FF]">
              Lire la vidéo
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
