import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Film, Eye, EyeOff, Loader2, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Connexion impossible. Vérifiez vos identifiants ou la connexion au serveur.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F3EF] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#FF5A36] text-[#0B0B0B] flex items-center justify-center mx-auto">
            <Film className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Espace Administrateur</h1>
          <p className="text-sm text-[#F5F3EF]/60">
            Connectez-vous pour gérer vos réalisations, messages et paramètres.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-7 sm:p-8 rounded-2xl bg-[#151515] border border-[#242424] space-y-5 shadow-2xl"
        >
          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-400">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
              Adresse email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@portfolio.local"
              className="w-full px-4 py-3 rounded-xl bg-[#0B0B0B] border border-[#242424] text-[#F5F3EF] text-sm focus:outline-none focus:border-[#FF5A36]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#F5F3EF]/70 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 pr-11 rounded-xl bg-[#0B0B0B] border border-[#242424] text-[#F5F3EF] text-sm focus:outline-none focus:border-[#FF5A36]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5F3EF]/50 hover:text-[#F5F3EF]"
                aria-label="Afficher ou masquer le mot de passe"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#FF5A36] text-[#0B0B0B] font-semibold text-sm hover:bg-[#ff7152] transition-colors disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            {submitting ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#F5F3EF]/55 hover:text-[#FF5A36] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Retour au site public
          </Link>
        </div>
      </div>
    </div>
  );
}
