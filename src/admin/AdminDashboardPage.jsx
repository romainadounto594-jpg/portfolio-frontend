import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  Eye,
  FolderKanban,
  MessageSquareQuote,
  Mail,
  MailWarning,
  Plus,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import api from '../services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 text-[#FF5A36] animate-spin" />
      </div>
    );
  }

  const stats = data?.stats || {};
  const statCards = [
    { label: 'Total réalisations', value: stats.total_projects ?? 0, icon: Film },
    { label: 'Réalisations publiées', value: stats.published_projects ?? 0, icon: Eye },
    { label: 'Catégories', value: stats.total_categories ?? 0, icon: FolderKanban },
    { label: 'Témoignages', value: stats.total_testimonials ?? 0, icon: MessageSquareQuote },
    { label: 'Messages reçus', value: stats.total_messages ?? 0, icon: Mail },
    { label: 'Messages non lus', value: stats.unread_messages ?? 0, icon: MailWarning, highlight: (stats.unread_messages ?? 0) > 0 },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F5F3EF]">Tableau de bord</h1>
          <p className="text-sm text-[#F5F3EF]/60 mt-1">
            Vue d’ensemble en temps réel de votre portfolio MySQL.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/projects/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5A36] text-[#0B0B0B] text-sm font-semibold hover:bg-[#ff7152] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Ajouter une réalisation
          </Link>
          <Link
            to="/admin/messages"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#151515] border border-[#242424] text-[#F5F3EF] text-sm font-medium hover:border-[#FF5A36] transition-colors"
          >
            Voir les messages
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`p-5 rounded-2xl bg-[#151515] border ${
                card.highlight ? 'border-[#FF5A36]' : 'border-[#242424]'
              } flex items-center justify-between`}
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-[#F5F3EF]/55">{card.label}</p>
                <p className="text-3xl font-bold text-[#F5F3EF] mt-1">{card.value}</p>
              </div>
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  card.highlight ? 'bg-[#FF5A36] text-[#0B0B0B]' : 'bg-[#242424] text-[#FF5A36]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Latest Projects & Latest Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Projects */}
        <div className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Dernières réalisations</h2>
            <Link to="/admin/projects" className="text-xs text-[#FF5A36] hover:underline inline-flex items-center gap-1">
              Tout voir <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.latest_projects?.length ? (
            <div className="space-y-3">
              {data.latest_projects.map((p) => (
                <Link
                  key={p.id}
                  to={`/admin/projects/${p.id}/edit`}
                  className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-[#242424]/60 transition-colors"
                >
                  <img
                    src={p.thumbnail_url}
                    alt={p.title}
                    className="w-16 h-10 rounded-lg object-cover bg-[#0B0B0B] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F5F3EF] truncate">{p.title}</p>
                    <p className="text-xs text-[#F5F3EF]/55">{p.category?.name}</p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      p.published ? 'bg-emerald-500/15 text-emerald-400' : 'bg-[#242424] text-[#F5F3EF]/60'
                    }`}
                  >
                    {p.published ? 'Publié' : 'Brouillon'}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#F5F3EF]/50 py-4">Aucune réalisation pour le moment.</p>
          )}
        </div>

        {/* Latest Messages */}
        <div className="p-6 rounded-2xl bg-[#151515] border border-[#242424] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Derniers messages</h2>
            <Link to="/admin/messages" className="text-xs text-[#FF5A36] hover:underline inline-flex items-center gap-1">
              Tout voir <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.latest_messages?.length ? (
            <div className="space-y-3">
              {data.latest_messages.map((m) => (
                <Link
                  key={m.id}
                  to="/admin/messages"
                  className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#0B0B0B]/60 border border-[#242424] hover:border-[#FF5A36]/50 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      {!m.is_read && <span className="w-2 h-2 rounded-full bg-[#FF5A36] shrink-0" />}
                      <p className="text-sm font-semibold text-[#F5F3EF] truncate">{m.subject}</p>
                    </div>
                    <p className="text-xs text-[#F5F3EF]/60 truncate">
                      {m.full_name} ({m.email})
                    </p>
                  </div>
                  <span className="text-[11px] text-[#F5F3EF]/45 shrink-0">
                    {new Date(m.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#F5F3EF]/50 py-4">Aucun message reçu.</p>
          )}
        </div>
      </div>
    </div>
  );
}
