import { useCallback, useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Loader2, Save, X } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

export default function AdminCategoriesPage() {
  const toast = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', display_order: 0 });
  const [submitting, setSubmitting] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/categories');
      setCategories(data.data || []);
    } catch {
      toast.error('Erreur lors du chargement des catégories.');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', description: '', display_order: categories.length + 1 });
  };

  const handleEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      description: cat.description || '',
      display_order: cat.display_order ?? 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/admin/categories/${editingId}`, form);
        toast.success('Catégorie mise à jour.');
      } else {
        await api.post('/admin/categories', form);
        toast.success('Catégorie créée.');
      }
      resetForm();
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la sauvegarde.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!categoryToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/categories/${categoryToDelete.id}`);
      setCategoryToDelete(null);
      toast.success('Catégorie supprimée.');
      loadCategories();
    } catch (err) {
      setCategoryToDelete(null);
      toast.error(err.response?.data?.message || 'Suppression impossible.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Catégories</h1>
        <p className="text-sm text-[#F5F3EF]/60 mt-1">
          Organisez les filtres de vos réalisations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-4 p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">
              {editingId ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-[#F5F3EF]/60 hover:text-[#F5F3EF]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Nom *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ex: Documentaire"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-1.5">
              Ordre d’affichage
            </label>
            <input
              type="number"
              min={0}
              value={form.display_order}
              onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF]"
            />
          </div>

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
        <div className="lg:col-span-8">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-7 h-7 text-[#FF5A36] animate-spin" />
            </div>
          ) : (
            <div className="rounded-2xl bg-[#151515] border border-[#242424] divide-y divide-[#242424]">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono text-[#FF5A36]">#{cat.display_order}</span>
                      <h3 className="font-bold text-[#F5F3EF]">{cat.name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#242424] text-xs text-[#F5F3EF]/70">
                        {cat.projects_count ?? 0} projet(s)
                      </span>
                    </div>
                    {cat.description && (
                      <p className="text-xs text-[#F5F3EF]/60 mt-1 truncate">{cat.description}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEdit(cat)}
                      className="p-2 rounded-lg bg-[#242424] text-[#F5F3EF] hover:text-[#FF5A36]"
                      title="Modifier"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategoryToDelete(cat)}
                      className="p-2 rounded-lg bg-[#242424] text-red-400 hover:bg-red-500/20"
                      title="Supprimer"
                      aria-label={`Supprimer la catégorie ${cat.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(categoryToDelete)}
        title="Supprimer cette catégorie ?"
        description={
          categoryToDelete
            ? `La catégorie « ${categoryToDelete.name} » sera supprimée définitivement. Cette action est irréversible.`
            : ''
        }
        isBusy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setCategoryToDelete(null)}
      />
    </div>
  );
}
