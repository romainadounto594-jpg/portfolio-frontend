import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [] }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="temoignages" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-[650px] mb-9"
        >
          <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
            Témoignages
          </span>
          <h2 className="mt-2 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
            Retours clients
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
              className="p-6 rounded-[18px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/40 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-3.5">
                <Quote className="w-6 h-6 text-[#61A8FF]" />
                <p className="text-[#EEF3FF]/90 text-sm sm:text-base leading-relaxed">
                  « {item.comment} »
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
                {item.client_photo_url ? (
                  <img
                    src={item.client_photo_url}
                    alt={item.client_name}
                    className="w-11 h-11 rounded-full object-cover border border-white/15"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#172239] text-[#61A8FF] font-display font-bold flex items-center justify-center">
                    {item.client_name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-bold text-sm text-[#EEF3FF]">{item.client_name}</p>
                  <p className="text-xs text-[#8CC4FF]">{item.service_type}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
