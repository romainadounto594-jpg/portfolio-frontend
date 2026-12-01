import { motion } from 'framer-motion';
import {
  Scissors,
  Palette,
  Sparkles,
  Volume2,
  Film,
  Clapperboard,
  Megaphone,
  Music,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Scissors,
  Palette,
  Sparkles,
  Volume2,
  Film,
  Clapperboard,
  Megaphone,
  Music,
  Layers,
};

export default function SkillsSection({ skills = [], software = [] }) {
  return (
    <section id="competences" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5 space-y-16">
        {/* Skills */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-[650px] mb-9"
          >
            <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
              Compétences
            </span>
            <h2 className="mt-2 mb-2.5 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
              Savoir-faire & Expertises
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((skill, idx) => {
              const IconComponent = ICON_MAP[skill.icon] || Film;
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: (idx % 4) * 0.06 }}
                  className="p-5 rounded-[18px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/45 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="w-10 h-10 rounded-[10px] bg-[#61A8FF]/[0.1] border border-[#61A8FF]/20 text-[#61A8FF] flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-[1.08rem] font-bold text-[#EEF3FF]">{skill.name}</h3>
                    {skill.description && (
                      <p className="text-sm text-[#A7B3C9] leading-relaxed">
                        {skill.description}
                      </p>
                    )}
                  </div>

                  {typeof skill.level === 'number' && (
                    <div className="pt-1">
                      <div className="h-1.5 w-full bg-[#172239] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.15 }}
                          className="h-full bg-gradient-to-r from-[#61A8FF] to-[#8CC4FF] rounded-full"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Software */}
        {software.length > 0 && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-[650px] mb-8"
            >
              <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
                Outils
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#EEF3FF]">
                Logiciels maîtrisés
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {software.map((sw, idx) => (
                <motion.div
                  key={sw.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="p-5 rounded-[18px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/45 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-11 h-11 rounded-[10px] bg-[#61A8FF]/[0.1] border border-[#61A8FF]/25 text-[#8CC4FF] font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {sw.icon || sw.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-[#EEF3FF] text-sm sm:text-base">{sw.name}</h4>
                    {sw.description && (
                      <p className="text-xs text-[#A7B3C9] leading-relaxed">{sw.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
