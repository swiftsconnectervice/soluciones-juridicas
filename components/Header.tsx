
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-[60] bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-primary-600 flex items-center justify-center rounded-lg shadow-lg group-hover:scale-110 transition-transform">
            <span className="text-white font-display text-xl font-bold">SJ</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-display text-xl font-bold text-primary-600 leading-none">Soluciones Jurídicas</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold mt-1">Despacho de Abogados</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-10">
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors">Inicio</a>
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors">
              Áreas de Práctica
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
          </div>
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors">¿Quiénes Somos?</a>
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors">Blog</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-50 text-primary-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.82 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </div>
            <span className="text-sm font-bold text-slate-700">55 2454 8118</span>
          </div>
          <button className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white rounded-full transition-all active:scale-95">
            Ubicación
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
