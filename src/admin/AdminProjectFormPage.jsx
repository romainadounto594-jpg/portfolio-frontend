import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Trash2, Loader2, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { extractYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtube';

export default function AdminProjectFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    description: '',
    category_id: '',
    youtube_url: '',
    project_date: new Date().toISOString().split('T')[0],
    featured: false,
    published: true,
    display_order: 0,
  });

  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [removeThumbnail, setRemoveThumbnail] = useState(false);

  const detectedVideoId = extractYouTubeId(form.youtube_url);

  useEffect(() => {
    const init = async () => {
      try {
        const catRes = await api.get('/admin/categories');
        const cats = catRes.data.data || [];
        setCategories(cats);

        if (isEdit) {
          const projRes = await api.get(`/admin/projects/${id}`);
          const p = projRes.data.data;
          setForm({
            title: p.title || '',
            description: p.description || '',
            category_id: String(p.category_id || ''),
            youtube_url: p.youtube_url || '',
            project_date: p.project_date || '',
            featured: Boolean(p.featured),
            published: Boolean(p.published),
            display_order: p.display_order ?? 0,
          });
          setThumbnailPreview(p.custom_thumbnail_url || null);
        } else if (cats.length > 0) {
          setForm((prev) => ({ ...prev, category_id: String(cats[0].id) }));
        }
      } catch {
        toast.error('Erreur lors du chargement du formulaire.');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [id, isEdit, toast]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailFile(file);
    setRemoveThumbnail(false);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleRemoveThumbnail = () => {
    setThumbnailFile(null);
    setThumbnailPreview(null);
    setRemoveThumbnail(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!detectedVideoId) {
      setErrors({ youtube_url: 'Veuillez saisir un lien YouTube valide.' });
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('title', form.title);
      payload.append('description', form.description);
      payload.append('category_id', form.category_id);
      payload.append('youtube_url', form.youtube_url);
      if (form.project_date) payload.append('project_date', form.project_date);
      payload.append('featured', form.featured ? '1' : '0');
      payload.append('published', form.published ? '1' : '0');
      payload.append('display_order', String(form.display_order || 0));

      if (thumbnailFile) {
        payload.append('thumbnail', thumbnailFile);
      }
      if (removeThumbnail) {
        payload.append('remove_thumbnail', '1');
      }

      if (isEdit) {
        await api.post(`/admin/projects/${id}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Réalisation mise à jour avec succès.');
      } else {
        await api.post('/admin/projects', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Réalisation publiée avec succès.');
      }

      navigate('/admin/projects');
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors) {
        const mapped = {};
        Object.keys(serverErrors).forEach((k) => {
          mapped[k] = serverErrors[k][0];
        });
        setErrors(mapped);
      }
      toast.error(err.response?.data?.message || "Erreur lors de l'enregistrement.");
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

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center gap-4">
        <Link
          to="/admin/projects"
          className="p-2.5 rounded-xl bg-[#151515] border border-[#242424] text-[#F5F3EF] hover:border-[#FF5A36] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {isEdit ? 'Modifier la réalisation' : 'Ajouter une réalisation'}
          </h1>
          <p className="text-sm text-[#F5F3EF]/60">
            Remplissez les informations ci-dessous pour publier la vidéo sur votre portfolio.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Main fields */}
        <div className="lg:col-span-7 space-y-5 p-6 rounded-2xl bg-[#151515] border border-[#242424]">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
              Titre du projet *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex: AURA — Spot Publicitaire"
              className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
            />
            {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
                Catégorie *
              </label>
              <select
                required
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category_id && <p className="text-xs text-red-400 mt-1">{errors.category_id}</p>}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
                Date du projet
              </label>
              <input
                type="date"
                value={form.project_date}
                onChange={(e) => setForm({ ...form, project_date: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
              Lien YouTube *
            </label>
            <input
              type="url"
              required
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
            />
            {form.youtube_url && (
              <div className="mt-2 flex items-center gap-2 text-xs">
                {detectedVideoId ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Lien YouTube valide (ID : {detectedVideoId})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-red-400">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Format YouTube non reconnu
                  </span>
                )}
              </div>
            )}
            {errors.youtube_url && <p className="text-xs text-red-400 mt-1">{errors.youtube_url}</p>}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
              Description *
            </label>
            <textarea
              rows={5}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Décrivez le contexte, le montage, l'étalonnage et les choix artistiques..."
              className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36] resize-none"
            />
            {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0B0B0B] border border-[#242424] cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="accent-[#FF5A36] w-4 h-4"
              />
              <span className="text-sm">Publier</span>
            </label>

            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0B0B0B] border border-[#242424] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="accent-[#FF5A36] w-4 h-4"
              />
              <span className="text-sm">Mettre en avant</span>
            </label>

            <div>
              <input
                type="number"
                min={0}
                value={form.display_order}
                onChange={(e) => setForm({ ...form, display_order: e.target.value })}
                placeholder="Ordre"
                title="Ordre d'affichage"
                className="w-full px-3 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
              />
            </div>
          </div>
        </div>

        {/* Right: Preview & Thumbnail Upload */}
        <div className="lg:col-span-5 space-y-5">
          {/* Live YouTube Preview */}
          <div className="p-5 rounded-2xl bg-[#151515] border border-[#242424] space-y-3">
            <p className="text-xs uppercase tracking-wider text-[#F5F3EF]/60 font-semibold">
              Prévisualisation vidéo
            </p>
            <div className="aspect-video rounded-xl overflow-hidden bg-[#0B0B0B] border border-[#242424]">
              {detectedVideoId ? (
                <iframe
                  src={getYouTubeEmbedUrl(detectedVideoId).replace('&autoplay=1', '')}
                  title="Prévisualisation YouTube"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#F5F3EF]/40 p-4 text-center">
                  Collez un lien YouTube valide pour prévisualiser la vidéo.
                </div>
              )}
            </div>
          </div>

          {/* Custom Thumbnail */}
          <div className="p-5 rounded-2xl bg-[#151515] border border-[#242424] space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-[#F5F3EF]/60 font-semibold">
                Miniature personnalisée (optionnel)
              </p>
              {thumbnailPreview && (
                <button
                  type="button"
                  onClick={handleRemoveThumbnail}
                  className="inline-flex items-center gap-1 text-xs text-red-400 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Retirer
                </button>
              )}
            </div>

            <div className="aspect-video rounded-xl overflow-hidden bg-[#0B0B0B] border border-[#242424]">
              {thumbnailPreview ? (
                <img src={thumbnailPreview} alt="Miniature" className="w-full h-full object-cover" />
              ) : detectedVideoId ? (
                <img
                  src={getYouTubeThumbnailUrl(detectedVideoId)}
                  alt="Miniature YouTube par défaut"
                  className="w-full h-full object-cover opacity-80"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#F5F3EF]/40">
                  Aperçu de la miniature
                </div>
              )}
            </div>

            <label className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs font-medium text-[#F5F3EF]/80 transition-colors">
              <Upload className="w-4 h-4 text-[#FF5A36]" />
              <span>Téléverser une image (JPG, PNG, WEBP — max 4 Mo)</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {errors.thumbnail && <p className="text-xs text-red-400">{errors.thumbnail}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#FF5A36] text-[#0B0B0B] font-semibold text-sm hover:bg-[#ff7152] transition-colors disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {submitting ? 'Enregistrement...' : isEdit ? 'Enregistrer les modifications' : 'Publier la réalisation'}
          </button>
        </div>
      </form>
    </div>
  );
}
