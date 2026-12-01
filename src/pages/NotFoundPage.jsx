import { Link } from 'react-router-dom';
import { Film, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-[#EEF3FF] flex items-center justify-center px-4 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-[18px] bg-[#111A2D] border border-white/10 text-[#61A8FF] flex items-center justify-center mx-auto">
          <Film className="w-8 h-8" />
        </div>
        <h1 className="text-6xl font-bold text-[#61A8FF]">404</h1>
        <h2 className="text-2xl font-bold">Page introuvable</h2>
        <p className="text-sm text-[#A7B3C9] leading-relaxed">
          La page que vous recherchez n’existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-[11px] bg-[#61A8FF] text-[#071426] text-sm font-semibold hover:bg-[#86BDFF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour au portfolio
        </Link>
      </div>
    </div>
  );
}
