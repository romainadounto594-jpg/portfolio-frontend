import { useCallback, useEffect, useState } from 'react';
import { Mail, MailOpen, Trash2, Search, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';

export default function AdminMessagesPage() {
  const toast = useToast();
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/messages', {
        params: {
          status,
          search: search || undefined,
          per_page: 30,
        },
      });
      setMessages(data.data || []);
    } catch {
      toast.error('Erreur lors du chargement des messages.');
    } finally {
      setLoading(false);
    }
  }, [status, search, toast]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const handleSelect = async (msg) => {
    setSelected(msg);
    if (!msg.is_read) {
      try {
        const { data } = await api.patch(`/admin/messages/${msg.id}/read`);
        setMessages((prev) => prev.map((m) => (m.id === msg.id ? data.data : m)));
        setSelected(data.data);
      } catch {
        // ignore
      }
    }
  };

  const toggleRead = async (msg) => {
    try {
      const endpoint = msg.is_read ? 'unread' : 'read';
      const { data } = await api.patch(`/admin/messages/${msg.id}/${endpoint}`);
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? data.data : m)));
      if (selected?.id === msg.id) setSelected(data.data);
      toast.success(data.message);
    } catch {
      toast.error('Action impossible.');
    }
  };

  const handleDelete = async () => {
    if (!messageToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/messages/${messageToDelete.id}`);
      toast.success('Message supprimé.');
      if (selected?.id === messageToDelete.id) setSelected(null);
      setMessageToDelete(null);
      loadMessages();
    } catch {
      setMessageToDelete(null);
      toast.error('Suppression impossible.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Messages</h1>
        <p className="text-sm text-[#F5F3EF]/60 mt-1">
          Consultez et gérez les demandes envoyées depuis le formulaire de contact.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between p-4 rounded-2xl bg-[#151515] border border-[#242424]">
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'Tous' },
            { key: 'unread', label: 'Non lus' },
            { key: 'read', label: 'Lus' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatus(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                status === tab.key
                  ? 'bg-[#FF5A36] text-[#0B0B0B]'
                  : 'bg-[#0B0B0B] border border-[#242424] text-[#F5F3EF]/75 hover:border-[#FF5A36]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="w-4 h-4 text-[#F5F3EF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0B0B0B] border border-[#242424] text-sm text-[#F5F3EF] focus:outline-none focus:border-[#FF5A36]"
          />
        </div>
      </div>

      {/* Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-[#151515] border border-[#242424] divide-y divide-[#242424] max-h-[600px] overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-7 h-7 text-[#FF5A36] animate-spin" />
            </div>
          ) : messages.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#F5F3EF]/55">Aucun message trouvé.</div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() => handleSelect(msg)}
                className={`w-full text-left p-4 transition-colors hover:bg-[#242424]/40 ${
                  selected?.id === msg.id ? 'bg-[#242424]/60' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="flex items-center gap-2 font-semibold text-sm text-[#F5F3EF] truncate">
                    {!msg.is_read && <span className="w-2 h-2 rounded-full bg-[#FF5A36] shrink-0" />}
                    {msg.full_name}
                  </span>
                  <span className="text-[11px] text-[#F5F3EF]/45 shrink-0">
                    {new Date(msg.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#FF5A36] truncate">{msg.subject}</p>
                <p className="text-xs text-[#F5F3EF]/55 truncate mt-1">{msg.message}</p>
              </button>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-7 rounded-2xl bg-[#151515] border border-[#242424] p-6">
          {selected ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#242424]">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-[#F5F3EF]">{selected.subject}</h2>
                  <p className="text-sm text-[#F5F3EF]/75">
                    De <span className="font-semibold text-[#F5F3EF]">{selected.full_name}</span> •{' '}
                    <a href={`mailto:${selected.email}`} className="text-[#FF5A36] hover:underline">
                      {selected.email}
                    </a>
                  </p>
                  {selected.service_type && (
                    <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-[#242424] text-xs text-[#F5F3EF]/80">
                      {selected.service_type}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(selected)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#242424] text-xs font-medium hover:text-[#FF5A36]"
                  >
                    {selected.is_read ? <Mail className="w-3.5 h-3.5" /> : <MailOpen className="w-3.5 h-3.5" />}
                    {selected.is_read ? 'Marquer non lu' : 'Marquer lu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMessageToDelete(selected)}
                    className="p-2 rounded-xl bg-[#242424] text-red-400 hover:bg-red-500/20"
                    title="Supprimer"
                    aria-label={`Supprimer le message de ${selected.full_name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-sm sm:text-base text-[#F5F3EF]/85 leading-relaxed whitespace-pre-line">
                {selected.message}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[260px] flex items-center justify-center text-sm text-[#F5F3EF]/45">
              Sélectionnez un message pour lire son contenu complet.
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(messageToDelete)}
        title="Supprimer ce message ?"
        description={
          messageToDelete
            ? `Le message de « ${messageToDelete.full_name} » sera supprimé définitivement. Cette action est irréversible.`
            : ''
        }
        isBusy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setMessageToDelete(null)}
      />
    </div>
  );
}
