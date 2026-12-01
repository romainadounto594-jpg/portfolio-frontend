import { motion } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    title: 'Prise de contact',
    description: 'Vous partagez votre besoin, vos objectifs et vos délais via le formulaire ou WhatsApp.',
  },
  {
    number: '02',
    title: 'Discussion du projet',
    description: 'Nous définissons ensemble le style visuel, le rythme, les références et le format de livraison.',
  },
  {
    number: '03',
    title: 'Préparation et montage',
    description: 'Dérushage, construction narrative, montage dynamique, étalonnage et sound design.',
  },
  {
    number: '04',
    title: 'Révisions',
    description: 'Affinage précis selon vos retours pour garantir un rendu parfaitement aligné avec votre vision.',
  },
  {
    number: '05',
    title: 'Livraison finale',
    description: 'Export haute qualité optimisé pour chaque plateforme (4K, réseaux sociaux, broadcast).',
  },
];

export default function ProcessSection() {
  return (
    <section id="processus" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-[650px] mb-9"
        >
          <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
            Méthodologie
          </span>
          <h2 className="mt-2 mb-2.5 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
            Processus de travail
          </h2>
          <p className="text-[#A7B3C9] text-sm sm:text-base">
            Un workflow clair, fluide et transparent de l’idée brute jusqu’au master final.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="pl-4 border-l-[3px] border-[#61A8FF] text-[#A7B3C9] text-[0.95rem] space-y-1.5"
            >
              <span className="text-xs font-mono font-bold text-[#8CC4FF]">{step.number}</span>
              <b className="block text-[#EEF3FF] text-[1.02rem]">{step.title}</b>
              <p className="text-sm leading-relaxed">{step.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
