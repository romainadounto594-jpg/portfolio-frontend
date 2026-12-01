import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Loader2 } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, FacebookIcon } from './SocialIcons';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { PORTFOLIO_EMAIL } from '../utils/constants';

const SERVICE_TYPES = [
  'Publicité / Spot de marque',
  'Clip musical',
  'Vidéo YouTube / Documentaire',
  'Événementiel / Aftermovie',
  'Motion Design',
  'Film institutionnel',
  'Étalonnage / Post-production',
  'Autre prestation',
];

export default function ContactSection({ siteSettings, profile }) {
  const toast = useToast();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    subject: '',
    service_type: SERVICE_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const email = PORTFOLIO_EMAIL;
  const whatsapp = siteSettings?.whatsapp || profile?.whatsapp || '+2290157749084';
  const socials = { ...(profile?.social_links || {}), ...(siteSettings?.social_links || {}) };

  const validate = () => {
    const next = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      next.full_name = 'Veuillez saisir votre nom complet.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Adresse email invalide.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Veuillez indiquer un sujet.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Votre message doit contenir au moins 10 caractères.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { data } = await api.post('/public/contact', form);
      toast.success(data.message || 'Message envoyé avec succès !');
      setForm({
        full_name: '',
        email: '',
        subject: '',
        service_type: SERVICE_TYPES[0],
        message: '',
      });
      setErrors({});
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors) {
        const mapped = {};
        Object.keys(serverErrors).forEach((k) => {
          mapped[k] = serverErrors[k][0];
        });
        setErrors(mapped);
      }
      toast.error(err.response?.data?.message || "Impossible d'envoyer le message. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`;

  return (
    <section id="contact" className="py-20 bg-[#0B1120] border-t border-white/10">
      <div className="max-w-[1120px] mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Direct Contact & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="text-[#61A8FF] text-[0.8rem] font-bold tracking-[0.12em] uppercase">
                Contact
              </span>
              <h2 className="mt-2 mb-3 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.04em] text-[#EEF3FF]">
                Travaillons ensemble
              </h2>
              <p className="text-[#A7B3C9] text-sm sm:text-base leading-relaxed">
                Un clip, une campagne publicitaire ou une vidéo YouTube ? Contactez-moi directement sur WhatsApp ou via le formulaire.
              </p>
            </div>

            <div className="space-y-3.5">
              <motion.a
                whileHover={{ y: -2 }}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-[18px] bg-[#111A2D] border border-[#61A8FF]/30 hover:border-[#61A8FF] transition-colors"
              >
                <div className="w-11 h-11 rounded-[11px] bg-[#61A8FF]/15 text-[#61A8FF] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#8CC4FF] font-semibold">
                    WhatsApp (Discussion directe)
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#EEF3FF]">{whatsapp}</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 rounded-[18px] bg-[#111A2D] border border-white/10 hover:border-[#61A8FF]/60 transition-colors"
              >
                <div className="w-11 h-11 rounded-[11px] bg-[#61A8FF]/15 text-[#61A8FF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A7B3C9]">Email</p>
                  <p className="text-sm sm:text-base font-semibold text-[#EEF3FF]">{email}</p>
                </div>
              </motion.a>
            </div>

            {/* Social Row */}
            <div className="pt-2 space-y-3">
              <p className="text-xs uppercase tracking-wider text-[#A7B3C9] font-semibold">
                Réseaux sociaux
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socials.youtube && (
                  <a
                    href={socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#111A2D] border border-white/10 text-sm text-[#C7DDFA] hover:border-[#61A8FF] transition-colors"
                  >
                    <YoutubeIcon className="w-4 h-4" /> YouTube
                  </a>
                )}
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#111A2D] border border-white/10 text-sm text-[#C7DDFA] hover:border-[#61A8FF] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" /> Instagram
                  </a>
                )}
                {socials.tiktok && (
                  <a
                    href={socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#111A2D] border border-white/10 text-sm text-[#C7DDFA] hover:border-[#61A8FF] transition-colors"
                  >
                    TikTok
                  </a>
                )}
                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#111A2D] border border-white/10 text-sm text-[#C7DDFA] hover:border-[#61A8FF] transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" /> Facebook
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-[18px] bg-[#111A2D] border border-white/10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A7B3C9] mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-[11px] bg-[#0B1120] border border-white/10 text-[#EEF3FF] text-sm focus:outline-none focus:border-[#61A8FF] transition-colors"
                  />
                  {errors.full_name && <p className="text-xs text-red-400 mt-1.5">{errors.full_name}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A7B3C9] mb-2">
                    Adresse email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jean@exemple.fr"
                    className="w-full px-4 py-3 rounded-[11px] bg-[#0B1120] border border-white/10 text-[#EEF3FF] text-sm focus:outline-none focus:border-[#61A8FF] transition-colors"
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A7B3C9] mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Montage spot publicitaire"
                    className="w-full px-4 py-3 rounded-[11px] bg-[#0B1120] border border-white/10 text-[#EEF3FF] text-sm focus:outline-none focus:border-[#61A8FF] transition-colors"
                  />
                  {errors.subject && <p className="text-xs text-red-400 mt-1.5">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A7B3C9] mb-2">
                    Type de prestation
                  </label>
                  <select
                    value={form.service_type}
                    onChange={(e) => setForm({ ...form, service_type: e.target.value })}
                    className="w-full px-4 py-3 rounded-[11px] bg-[#0B1120] border border-white/10 text-[#EEF3FF] text-sm focus:outline-none focus:border-[#61A8FF] transition-colors"
                  >
                    {SERVICE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A7B3C9] mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Décrivez votre projet, vos délais, la durée souhaitée..."
                  className="w-full px-4 py-3 rounded-[11px] bg-[#0B1120] border border-white/10 text-[#EEF3FF] text-sm focus:outline-none focus:border-[#61A8FF] transition-colors resize-none"
                />
                {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-[11px] bg-[#61A8FF] hover:bg-[#86BDFF] text-[#071426] font-semibold text-sm transition-colors disabled:opacity-50"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {submitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
