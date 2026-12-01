import { useEffect, useState } from 'react';
import { Loader2, Save, Upload } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { extractYouTubeId, getYouTubeEmbedUrl } from '../utils/youtube';

export default function AdminProfilePage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    editor_name: '',
    tagline: '',
    bio: '',
    background: '',
    experience: '',
    specialtiesText: '',
    philosophy: '',
    email: '',
    whatsapp: '',
    location: '',
    youtube: '',
    instagram: '',
    tiktok: '',
    facebook: '',
    showreel_title: '',
    showreel_description: '',
    showreel_youtube_url: '',
  });

  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [showreelFile, setShowreelFile] = useState(null);
  const [showreelPreview, setShowreelPreview] = useState(null);

  useEffect(() => {
    api
      .get('/admin/profile')
      .then((res) => {
        const p = res.data.data;
        setForm({
          editor_name: p.editor_name || '',
          tagline: p.tagline || '',
          bio: p.bio || '',
          background: p.background || '',
          experience: p.experience || '',
          specialtiesText: (p.specialties || []).join('\n'),
          philosophy: p.philosophy || '',
          email: p.email || '',
          whatsapp: p.whatsapp || '',
          location: p.location || '',
          youtube: p.social_links?.youtube || '',
          instagram: p.social_links?.instagram || '',
          tiktok: p.social_links?.tiktok || '',
          facebook: p.social_links?.facebook || '',
          showreel_title: p.showreel_title || '',
          showreel_description: p.showreel_description || '',
          showreel_youtube_url: p.showreel_youtube_url || '',
        });
        setPhotoPreview(p.photo_url || null);
        setShowreelPreview(p.showreel_custom_thumbnail_url || p.showreel_thumbnail_url || null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('editor_name', form.editor_name);
      payload.append('tagline', form.tagline);
      payload.append('bio', form.bio);
      payload.append('background', form.background);
      payload.append('experience', form.experience);
      payload.append('philosophy', form.philosophy);
      payload.append('email', form.email);
      payload.append('whatsapp', form.whatsapp);
      payload.append('location', form.location);
      payload.append('showreel_title', form.showreel_title);
      payload.append('showreel_description', form.showreel_description);
      payload.append('showreel_youtube_url', form.showreel_youtube_url);

      const specialties = form.specialtiesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      specialties.forEach((s, i) => payload.append(`specialties[${i}]`, s));

      payload.append('social_links[youtube]', form.youtube);
      payload.append('social_links[instagram]', form.instagram);
      payload.append('social_links[tiktok]', form.tiktok);
      payload.append('social_links[facebook]', form.facebook);

      if (photoFile) payload.append('photo', photoFile);
      if (showreelFile) payload.append('showreel_thumbnail', showreelFile);

      await api.post('/admin/profile', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Profil et Showreel enregistrés avec succès.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la mise à jour.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="w-8 h-8 text-[#FF5A36] animate-spin" />
      </div>
    );
  }

  const showreelVideoId = extractYouTubeId(form.showreel_youtube_url);

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Mon profil & Showreel</h1>
          <p className="text-sm text-[#F5F3EF]/60 mt-1">
            Personnalisez votre présentation, votre parcours et votre bande démo principale.
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5A36] text-[#0B0B0B] text-sm font-semibold hover:bg-[#ff7152] transition-colors disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Enregistrer
        </button>
      </div>

      {/* Section Profil */}
      <div className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-5">
        <h2 className="text-lg font-bold text-[#FF5A36]">Identité & À propos</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Nom du monteur *
            </label>
            <input
              type="text"
              required
              value={form.editor_name}
              onChange={(e) => setForm({ ...form, editor_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Expérience
            </label>
            <input
              type="text"
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
            Phrase d’accroche (Hero)
          </label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Présentation personnelle
            </label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Parcours
            </label>
            <textarea
              rows={4}
              value={form.background}
              onChange={(e) => setForm({ ...form, background: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Spécialités (une par ligne)
            </label>
            <textarea
              rows={4}
              value={form.specialtiesText}
              onChange={(e) => setForm({ ...form, specialtiesText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Philosophie de travail
            </label>
            <textarea
              rows={4}
              value={form.philosophy}
              onChange={(e) => setForm({ ...form, philosophy: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
            Photo professionnelle
          </label>
          <div className="flex items-center gap-4">
            {photoPreview && (
              <img src={photoPreview} alt="Portrait" className="w-16 h-16 rounded-xl object-cover border border-[#242424]" />
            )}
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs">
              <Upload className="w-4 h-4 text-[#FF5A36]" />
              <span>Téléverser une photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setPhotoFile(f);
                    setPhotoPreview(URL.createObjectURL(f));
                  }
                }}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Section Showreel */}
      <div className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-5">
        <h2 className="text-lg font-bold text-[#FF5A36]">Showreel Principal</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
                Titre du Showreel
              </label>
              <input
                type="text"
                value={form.showreel_title}
                onChange={(e) => setForm({ ...form, showreel_title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
                Lien YouTube du Showreel
              </label>
              <input
                type="url"
                value={form.showreel_youtube_url}
                onChange={(e) => setForm({ ...form, showreel_youtube_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
                Description du Showreel
              </label>
              <textarea
                rows={3}
                value={form.showreel_description}
                onChange={(e) => setForm({ ...form, showreel_description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-video rounded-xl overflow-hidden bg-[#0B0B0B] border border-[#242424]">
              {showreelVideoId ? (
                <iframe
                  src={getYouTubeEmbedUrl(showreelVideoId).replace('&autoplay=1', '')}
                  title="Showreel Preview"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#F5F3EF]/40">
                  Aperçu Showreel
                </div>
              )}
            </div>

            <label className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs">
              <Upload className="w-4 h-4 text-[#FF5A36]" />
              <span>Miniature personnalisée du Showreel</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setShowreelFile(f);
                    setShowreelPreview(URL.createObjectURL(f));
                  }
                }}
                className="hidden"
              />
            </label>
            {showreelPreview && (
              <img src={showreelPreview} alt="Showreel thumb" className="h-20 w-full object-cover rounded-lg border border-[#242424]" />
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
