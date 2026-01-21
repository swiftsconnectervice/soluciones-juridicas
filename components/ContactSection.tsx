
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 reveal">
          <div className="flex flex-col lg:flex-row">
            {/* Sidebar info */}
            <div className="lg:w-2/5 bg-primary-600 p-12 lg:p-16 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-4xl font-display font-bold leading-tight">Agenda tu Asesoría Gratuita</h2>
                <p className="text-primary-100 text-lg leading-relaxed opacity-90">
                  No permitas que tus dudas legales se conviertan en problemas mayores. Déjanos tus datos y un especialista te contactará de inmediato.
                </p>
                
                <div className="space-y-8 pt-6">
                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors shadow-inner">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                      <p className="font-bold text-lg">Respuesta rápida</p>
                      <p className="text-primary-100/60 text-sm">Menos de 30 minutos</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-5 group">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors shadow-inner">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    </div>
                    <div>
                      <p className="font-bold text-lg">Privacidad Garantizada</p>
                      <p className="text-primary-100/60 text-sm">Tus datos están 100% seguros</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:w-3/5 p-12 lg:p-16">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre Completo*</label>
                    <input 
                      type="text" 
                      placeholder="Escribe tu nombre" 
                      className="w-full px-6 py-4 rounded-xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-600 transition-all outline-none text-slate-700 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Teléfono (WhatsApp)*</label>
                    <input 
                      type="tel" 
                      placeholder="55 0000 0000" 
                      className="w-full px-6 py-4 rounded-xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-600 transition-all outline-none text-slate-700 font-medium"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Correo Electrónico</label>
                  <input 
                    type="email" 
                    placeholder="ejemplo@correo.com" 
                    className="w-full px-6 py-4 rounded-xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-600 transition-all outline-none text-slate-700 font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">¿En qué podemos ayudarte?</label>
                  <textarea 
                    rows={4} 
                    placeholder="Breve descripción de tu caso..." 
                    className="w-full px-6 py-4 rounded-xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary-50 focus:border-primary-600 transition-all outline-none resize-none text-slate-700 font-medium"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary-600 text-white font-bold py-5 rounded-xl hover:bg-primary-700 hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95 shadow-lg shadow-primary-600/20"
                >
                  Enviar Solicitud
                </button>
                
                <p className="text-center text-[10px] text-slate-400 font-medium uppercase tracking-widest">
                  Al enviar, aceptas nuestro Aviso de Privacidad. No compartimos tus datos.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
