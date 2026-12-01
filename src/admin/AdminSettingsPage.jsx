import { useEffect, useState } from 'react';
import { Loader2, Save, Upload, Plus, Trash2 } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function AdminSettingsPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [site, setSite] = useState({
    portfolio_name: '',
    email: '',
    whatsapp: '',
    meta_title: '',
    meta_description: '',
    youtube: '',
    instagram: '',
    tiktok: '',
    facebook: '',
  });
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);

  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: '', type: 'skill', description: '', level: 90, icon: 'Film' });

  useEffect(() => {
    Promise.all([api.get('/admin/site-settings'), api.get('/admin/skills')])
      .then(([siteRes, skillsRes]) => {
        const s = siteRes.data.data;
        setSite({
          portfolio_name: s.portfolio_name || '',
          email: s.email || '',
          whatsapp: s.whatsapp || '',
          meta_title: s.meta_title || '',
          meta_description: s.meta_description || '',
          youtube: s.social_links?.youtube || '',
          instagram: s.social_links?.instagram || '',
          tiktok: s.social_links?.tiktok || '',
          facebook: s.social_links?.facebook || '',
        });
        setLogoPreview(s.logo_url || null);
        setSkills(skillsRes.data.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSaveSite = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('portfolio_name', site.portfolio_name);
      payload.append('email', site.email);
      payload.append('whatsapp', site.whatsapp);
      payload.append('meta_title', site.meta_title);
      payload.append('meta_description', site.meta_description);
      payload.append('social_links[youtube]', site.youtube);
      payload.append('social_links[instagram]', site.instagram);
      payload.append('social_links[tiktok]', site.tiktok);
      payload.append('social_links[facebook]', site.facebook);
      if (logoFile) payload.append('logo', logoFile);
      if (faviconFile) payload.append('favicon', faviconFile);

      await api.post('/admin/site-settings', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Paramètres du site enregistrés.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la sauvegarde.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/admin/skills', newSkill);
      setSkills((prev) => [...prev, data.data]);
      setNewSkill({ name: '', type: 'skill', description: '', level: 90, icon: 'Film' });
      toast.success('Élément ajouté.');
    } catch {
      toast.error("Impossible d'ajouter la compétence.");
    }
  };

  const handleDeleteSkill = async (id) => {
    try {
      await api.delete(`/admin/skills/${id}`);
      setSkills((prev) => prev.filter((s) => s.id !== id));
      toast.success('Supprimé.');
    } catch {
      toast.error('Erreur lors de la suppression.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="w-8 h-8 text-[#FF5A36] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-5xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Paramètres & Compétences</h1>
        <p className="text-sm text-[#F5F3EF]/60 mt-1">
          Configurez l’identité du site, le SEO et vos compétences/logiciels.
        </p>
      </div>

      {/* Site Settings Form */}
      <form onSubmit={handleSaveSite} className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#FF5A36]">Paramètres généraux & SEO</h2>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A36] text-[#0B0B0B] text-sm font-semibold"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Enregistrer
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Nom du portfolio *
            </label>
            <input
              type="text"
              required
              value={site.portfolio_name}
              onChange={(e) => setSite({ ...site, portfolio_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Email public
            </label>
            <input
              type="email"
              value={site.email}
              onChange={(e) => setSite({ ...site, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              WhatsApp
            </label>
            <input
              type="text"
              value={site.whatsapp}
              onChange={(e) => setSite({ ...site, whatsapp: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Meta Title (SEO)
            </label>
            <input
              type="text"
              value={site.meta_title}
              onChange={(e) => setSite({ ...site, meta_title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              YouTube URL
            </label>
            <input
              type="url"
              value={site.youtube}
              onChange={(e) => setSite({ ...site, youtube: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
            Meta Description (SEO)
          </label>
          <textarea
            rows={2}
            value={site.meta_description}
            onChange={(e) => setSite({ ...site, meta_description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="url"
            placeholder="Instagram URL"
            value={site.instagram}
            onChange={(e) => setSite({ ...site, instagram: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
          <input
            type="url"
            placeholder="TikTok URL"
            value={site.tiktok}
            onChange={(e) => setSite({ ...site, tiktok: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
          <input
            type="url"
            placeholder="Facebook URL"
            value={site.facebook}
            onChange={(e) => setSite({ ...site, facebook: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <div className="flex items-center gap-3">
            {logoPreview && <img src={logoPreview} alt="Logo" className="h-10 w-auto bg-[#0B0B0B] p-1 rounded" />}
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs">
              <Upload className="w-4 h-4 text-[#FF5A36]" /> Logo
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setLogoFile(f);
                    setLogoPreview(URL.createObjectURL(f));
                  }
                }}
                className="hidden"
              />
            </label>
          </div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs">
            <Upload className="w-4 h-4 text-[#FF5A36]" /> Favicon
            <input
              type="file"
              accept=".ico,.png,.svg,.webp"
              onChange={(e) => setFaviconFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        </div>
      </form>

      {/* Skills & Software Management */}
      <div className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-5">
        <h2 className="text-lg font-bold text-[#FF5A36]">Compétences & Logiciels</h2>

        <form onSubmit={handleAddSkill} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          <input
            type="text"
            required
            placeholder="Nom (ex: Étalonnage)"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
          <select
            value={newSkill.type}
            onChange={(e) => setNewSkill({ ...newSkill, type: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          >
            <option value="skill">Compétence</option>
            <option value="software">Logiciel</option>
          </select>
          <input
            type="text"
            placeholder="Courte description"
            value={newSkill.description}
            onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF5A36] text-[#0B0B0B] text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skills.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B0B0B] border border-[#242424]"
            >
              <div>
                <p className="text-sm font-semibold text-[#F5F3EF]">
                  {s.name}{' '}
                  <span className="text-[11px] uppercase text-[#FF5A36] ml-1">
                    ({s.type === 'software' ? 'Logiciel' : 'Compétence'})
                  </span>
                </p>
                {s.description && <p className="text-xs text-[#F5F3EF]/55">{s.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => handleDeleteSkill(s.id)}
                className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
