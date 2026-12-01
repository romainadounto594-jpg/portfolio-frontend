import { useState } from 'react';
import { NavLink, Outlet, Navigate, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  FolderKanban,
  MessageSquareQuote,
  Mail,
  UserCog,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SIDEBAR_LINKS = [
  { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Réalisations', icon: Film },
  { to: '/admin/categories', label: 'Catégories', icon: FolderKanban },
  { to: '/admin/testimonials', label: 'Témoignages', icon: MessageSquareQuote },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/profile', label: 'Mon profil & Showreel', icon: UserCog },
  { to: '/admin/settings', label: 'Paramètres & Compétences', icon: Settings },
];

export default function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#FF5A36] animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between p-5">
      <div className="space-y-8">
        {/* Brand */}
        <div className="flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-[#FF5A36] text-[#0B0B0B] flex items-center justify-center">
              <Film className="w-5 h-5" />
            </span>
            <div>
              <p className="font-display font-bold text-sm tracking-wider uppercase text-[#F5F3EF]">
                STUDIO ADMIN
              </p>
              <p className="text-[11px] text-[#F5F3EF]/50 truncate max-w-[140px]">{user.email}</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#F5F3EF]/70 hover:text-[#F5F3EF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FF5A36] text-[#0B0B0B] font-semibold'
                      : 'text-[#F5F3EF]/70 hover:bg-[#242424] hover:text-[#F5F3EF]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-2 pt-6 border-t border-[#242424]">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#F5F3EF]/75 hover:bg-[#242424] hover:text-[#F5F3EF] transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Voir le portfolio</span>
        </a>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F3EF] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 bg-[#151515] border-r border-[#242424] sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-72 h-full bg-[#151515] border-r border-[#242424]"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 bg-[#151515]/95 backdrop-blur-md border-b border-[#242424] px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-[#242424] text-[#F5F3EF]"
            aria-label="Ouvrir le menu admin"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-display font-bold text-sm uppercase tracking-wider">
            Administration
          </span>
          <a href="/" target="_blank" rel="noopener noreferrer" className="p-2 text-[#FF5A36]">
            <ExternalLink className="w-5 h-5" />
          </a>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
