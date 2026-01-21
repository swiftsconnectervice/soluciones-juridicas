
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24 hero-pattern">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 space-y-10 reveal active">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 text-primary-600 text-xs font-bold uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span>
            Compromiso y Resultados
          </div>
          
          <h2 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] text-slate-900">
            Justicia de Alto Nivel al <br/>
            <span className="text-primary-600 italic">Alcance de tu Bolsillo</span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
            Defensa legal experta con honorarios ajustados a tu realidad. En Soluciones Jurídicas, creemos que el acceso a la justicia no debe ser un privilegio, sino un derecho accesible para todos.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
            <a 
              href="https://wa.me/525524548118" 
              className="flex items-center justify-center gap-3 bg-whatsapp text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-[0_20px_40px_-10px_rgba(37,211,102,0.4)] hover:-translate-y-1 transition-all w-full sm:w-auto active:scale-95"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.512-2.96-2.626-.087-.114-.708-.941-.708-1.793 0-.852.449-1.27.608-1.44.159-.171.348-.214.464-.214.116 0 .232.001.333.006.106.005.249-.04.389.297.144.348.491 1.197.534 1.284.043.087.072.188.014.304-.058.116-.087.188-.174.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.434-.506.549-.68.116-.174.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2 22l4.957-1.3c1.514.838 3.245 1.3 5.043 1.3 5.523 0 10-4.477 10-10S17.523 2 12 2z"></path></svg>
              Solicitar Asesoría Gratis
            </a>
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-slate-700">Atención 24/7</p>
              <p className="text-xs text-slate-500">Respuesta en menos de 30 min</p>
            </div>
          </div>
        </div>

        <div className="flex-1 relative reveal active">
          {/* Decorative background shape */}
          <div className="absolute -inset-10 bg-primary-600/5 rounded-[40px] blur-3xl rotate-6"></div>
          
          <div className="relative z-10">
            <img 
              alt="Lic. Víctor Carrillo" 
              className="rounded-[32px] shadow-2xl object-cover w-full h-[450px] md:h-[600px] border-8 border-white" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd5DzuV3s5p4Tq8rEEjziwJpX98bSYK0Y2b_-_zIQGRiNLtA1xn2jrBSRiPNYzabaHGPlioH2ptuIEOZaTAscKSEKkf_lRoLg0BodNet1dl_GggpbWGchM38mBkb4xwCDqVUrv6jcpMZLRKyBde8YOedZbRTtfv4if9h_7Y-_OtrI-7MQwYLm_ZLveDzVSP_pof1JHpI-JTFqg4DWsZ0sb1wDxdOBJDSTrrG1yGeCJlLqbayYjoq1vWmoTs9addLCzP6o2clJAyiZ3"
            />
            
            <div className="absolute -bottom-10 -left-6 md:-left-12 bg-white p-6 md:p-8 rounded-2xl shadow-2xl flex items-center gap-5 border border-slate-50 max-w-[320px] animate-[bounce_5s_infinite]">
              <div className="w-14 h-14 bg-primary-50 text-primary-600 flex items-center justify-center rounded-xl shadow-inner">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-slate-900 leading-tight">Lic. Víctor Carrillo</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Director General</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
