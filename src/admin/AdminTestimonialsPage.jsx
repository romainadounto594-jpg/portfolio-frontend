import { useCallback, useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, Loader2, Save, X, Upload } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

export default function AdminTestimonialsPage() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    client_name: '',
    service_type: '',
    comment: '',
    published: true,
    display_order: 0,
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/testimonials');
      setItems(data.data || []);
    } catch {
      toast.error('Erreur lors du chargement des témoignages.');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const resetForm = () => {
    setEditingId(null);
    setForm({ client_name: '', service_type: '', comment: '', published: true, display_order: 0 });
    setPhotoFile(null);
    setPhotoPreview(null);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      client_name: item.client_name,
      service_type: item.service_type,
      comment: item.comment,
      published: Boolean(item.published),
      display_order: item.display_order ?? 0,
    });
    setPhotoFile(null);
    setPhotoPreview(item.client_photo_url || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('client_name', form.client_name);
      payload.append('service_type', form.service_type);
      payload.append('comment', form.comment);
      payload.append('published', form.published ? '1' : '0');
      payload.append('display_order', String(form.display_order || 0));
      if (photoFile) payload.append('client_photo', photoFile);

      if (editingId) {
        await api.post(`/admin/testimonials/${editingId}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Témoignage mis à jour.');
      } else {
        await api.post('/admin/testimonials', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Témoignage ajouté.');
      }
      resetForm();
      loadTestimonials();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la sauvegarde.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (item) => {
    try {
      const { data } = await api.patch(`/admin/testimonials/${item.id}/toggle-publish`);
      setItems((prev) => prev.map((t) => (t.id === item.id ? data.data : t)));
      toast.success(data.message);
    } catch {
      toast.error('Impossible de modifier le statut.');
    }
  };

  const handleDelete = async () => {
    if (!testimonialToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/testimonials/${testimonialToDelete.id}`);
      setTestimonialToDelete(null);
      toast.success('Témoignage supprimé.');
      loadTestimonials();
    } catch {
      setTestimonialToDelete(null);
      toast.error('Suppression impossible.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Témoignages</h1>
        <p className="text-sm text-[#F5F3EF]/60 mt-1">
          Gérez les avis clients affichés sur votre portfolio public.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">
              {editingId ? 'Modifier le témoignage' : 'Ajouter un témoignage'}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-[#F5F3EF]/60 hover:text-[#F5F3EF]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Nom du client *
            </label>
            <input
              type="text"
              required
              value={form.client_name}
              onChange={(e) => setForm({ ...form, client_name: e.target.value })}
              placeholder="Ex: Sarah L. — Directrice Artistique"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Type de prestation *
            </label>
            <input
              type="text"
              required
              value={form.service_type}
              onChange={(e) => setForm({ ...form, service_type: e.target.value })}
              placeholder="Ex: Clip musical & Étalonnage"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Commentaire *
            </label>
            <textarea
              rows={4}
              required
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Photo client (facultative)
            </label>
            <div className="flex items-center gap-3">
              {photoPreview && (
                <img src={photoPreview} alt="Aperçu" className="w-11 h-11 rounded-full object-cover border border-[#242424]" />
              )}
              <label className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0B0B0B] border border-dashed border-[#242424] hover:border-[#FF5A36] cursor-pointer text-xs text-[#F5F3EF]/80">
                <Upload className="w-4 h-4 text-[#FF5A36]" />
                <span>Choisir une photo</span>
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

          <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0B0B0B] border border-[#242424] cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="accent-[#FF5A36] w-4 h-4"
            />
            <span className="text-sm">Publier sur le site</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#FF5A36] text-[#0B0B0B] font-semibold text-sm hover:bg-[#ff7152] transition-colors disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {editingId ? 'Mettre à jour' : 'Ajouter'}
          </button>
        </form>

        {/* List */}
        <div className="lg:col-span-7 space-y-4">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-7 h-7 text-[#FF5A36] animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-[#151515] border border-[#242424] text-sm text-[#F5F3EF]/60">
              Aucun témoignage enregistré pour le moment.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#151515] border border-[#242424] space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {item.client_photo_url ? (
                      <img src={item.client_photo_url} alt={item.client_name} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#242424] text-[#FF5A36] font-bold flex items-center justify-center">
                        {item.client_name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm">{item.client_name}</p>
                      <p className="text-xs text-[#FF5A36]">{item.service_type}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggle(item)}
                      className={`px-2.5 py-1 rounded-full text-xs inline-flex items-center gap-1 ${
                        item.published ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#242424] text-[#F5F3EF]/60'
                      }`}
                    >
                      {item.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {item.published ? 'Publié' : 'Masqué'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="p-2 rounded-lg bg-[#242424] text-[#F5F3EF] hover:text-[#FF5A36]"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setTestimonialToDelete(item)}
                      className="p-2 rounded-lg bg-[#242424] text-red-400 hover:bg-red-500/20"
                      title="Supprimer"
                      aria-label={`Supprimer le témoignage de ${item.client_name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#F5F3EF]/80 leading-relaxed">« {item.comment} »</p>
              </div>
            ))
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(testimonialToDelete)}
        title="Supprimer ce témoignage ?"
        description={
          testimonialToDelete
            ? `Le témoignage de « ${testimonialToDelete.client_name} » sera supprimé définitivement. Cette action est irréversible.`
            : ''
        }
        isBusy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setTestimonialToDelete(null)}
      />
    </div>
  );
}
