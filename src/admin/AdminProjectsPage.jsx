import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Loader2,
} from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

export default function AdminProjectsPage() {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadCategories = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/categories');
      setCategories(data.data || []);
    } catch {
      // handled gracefully
    }
  }, []);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/projects', {
        params: {
          search: search || undefined,
          category_id: categoryId || undefined,
          page,
          per_page: 10,
        },
      });
      setProjects(data.data || []);
      setMeta(data.meta || { current_page: 1, last_page: 1, total: 0 });
    } catch {
      toast.error('Erreur lors du chargement des réalisations.');
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, page, toast]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleTogglePublish = async (project) => {
    try {
      const { data } = await api.patch(`/admin/projects/${project.id}/toggle-publish`);
      setProjects((prev) => prev.map((p) => (p.id === project.id ? data.data : p)));
      toast.success(data.message);
    } catch {
      toast.error('Impossible de modifier le statut.');
    }
  };

  const handleToggleFeatured = async (project) => {
    try {
      const { data } = await api.patch(`/admin/projects/${project.id}/toggle-featured`);
      setProjects((prev) => prev.map((p) => (p.id === project.id ? data.data : p)));
      toast.success(data.message);
    } catch {
      toast.error('Impossible de modifier la mise en avant.');
    }
  };

  const handleDelete = async () => {
    if (!projectToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/projects/${projectToDelete.id}`);
      setProjectToDelete(null);
      toast.success('Réalisation supprimée.');
      loadProjects();
    } catch {
      setProjectToDelete(null);
      toast.error('Erreur lors de la suppression.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Réalisations</h1>
          <p className="text-sm text-[#F5F3EF]/60 mt-1">{meta.total} projet(s) au total</p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A36] text-[#0B0B0B] text-sm font-semibold hover:bg-[#ff7152] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Ajouter une réalisation
        </Link>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#151515] border border-[#242424]">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-[#F5F3EF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher par titre..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
          />
        </div>

        <select
          value={categoryId}
          onChange={(e) => {
            setCategoryId(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
        >
          <option value="">Toutes les catégories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table / List */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 text-[#FF5A36] animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#151515] border border-[#242424] text-[#F5F3EF]/60">
          Aucune réalisation trouvée.
        </div>
      ) : (
        <div className="rounded-2xl bg-[#151515] border border-[#242424] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#242424] text-xs uppercase tracking-wider text-[#F5F3EF]/50">
                  <th className="p-4">Projet</th>
                  <th className="p-4">Catégorie</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4">À la une</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242424] text-sm">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-[#242424]/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={p.thumbnail_url}
                          alt={p.title}
                          className="w-20 h-12 rounded-lg object-cover bg-[#0B0B0B] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#F5F3EF] truncate max-w-xs">{p.title}</p>
                          <p className="text-xs text-[#F5F3EF]/50">{p.project_date || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-[#F5F3EF]/75">{p.category?.name || '—'}</td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(p)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                          p.published
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-[#242424] text-[#F5F3EF]/60'
                        }`}
                      >
                        {p.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        {p.published ? 'Publié' : 'Masqué'}
                      </button>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(p)}
                        className={`p-2 rounded-lg transition-colors ${
                          p.featured ? 'text-[#FF5A36] bg-[#FF5A36]/15' : 'text-[#F5F3EF]/35 hover:text-[#F5F3EF]'
                        }`}
                        title="Mettre en avant"
                      >
                        <Star className={`w-4 h-4 ${p.featured ? 'fill-current' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/admin/projects/${p.id}/edit`}
                          className="p-2 rounded-lg bg-[#242424] text-[#F5F3EF] hover:text-[#FF5A36] transition-colors"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setProjectToDelete(p)}
                          className="p-2 rounded-lg bg-[#242424] text-red-400 hover:bg-red-500/20 transition-colors"
                          title="Supprimer"
                          aria-label={`Supprimer la réalisation ${p.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {meta.last_page > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`w-9 h-9 rounded-lg text-sm font-semibold ${
                n === meta.current_page
                  ? 'bg-[#FF5A36] text-[#0B0B0B]'
                  : 'bg-[#151515] border border-[#242424] text-[#F5F3EF]/75 hover:border-[#FF5A36]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(projectToDelete)}
        title="Supprimer cette réalisation ?"
        description={
          projectToDelete
            ? `« ${projectToDelete.title} » sera supprimée définitivement du portfolio. Cette action est irréversible.`
            : ''
        }
        isBusy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setProjectToDelete(null)}
      />
    </div>
  );
}
