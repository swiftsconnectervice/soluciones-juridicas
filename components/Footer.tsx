
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 flex items-center justify-center rounded-lg shadow-lg">
                <span className="text-white font-display text-xl font-bold">SJ</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight">Soluciones Jurídicas</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Despacho líder en la Ciudad de México con más de 15 años de experiencia brindando asesoría legal honesta, eficiente y accesible para todos.
            </p>
            <div className="flex gap-4">
              {[
                "https://lh3.googleusercontent.com/aida-public/AB6AXuBzEFDzx451OeFTbgy3FPJ6H-I_NFs2oXGlk8XLRmIIB2vpnCqM3Ov5nrwiiuxLzMn2Ech6rNCqyTQQ2gIDyuL0aSlHf6uF9R_ymH5APlXc-yO-0Tfsbjr10M7jO_WkRAY7U849TRuDmxzZBTKw8XTwVHG6rVHdPsRXUE_vbYLKbF3WayBwRZj70KxNan-e2JKlds1WcthTeP9ajzvYUyo1zitiDcmy-X1dn6AuaI4s_tOQWBfyCa9wx9m8Z94BoRGr8XZpBaW7_XjM",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuBmuNvr3EejiY5yoxspxLvpOOE-RxGSylZUHNt8sTKGNYwMfP9O1MP-9xLkmf74LFlvXFxbDMP9q6G1TKWvs_HhAX0QGshTIHxoFN-Cu2VBsFVNpyBq-WOAG_GOFDySogZCQHUzwc2TafzorrS0mPes9RG32URyk_NpA7FVCKfh79CJkOUv3tcOHHK9AMnuPPRNqxF9RuwY0N5tF41TQI5QglGJJepMHzl_m4xLUYp3A_peNKBzo2JW-IF-OCo8y2_rJ-Pn-YrYKON2",
                "https://lh3.googleusercontent.com/aida-public/AB6AXuDAWbAYOaSKrwGcfzHR6OQ-5d1rvJM_8qpc_WBMjzA_vNSxN3R3WVmLc1vsivqwYLxPkCXSS0ioUFuwYWA0Ic_NKp6Pd5klwN3kAXnwt_F7LnmKMrKXzHINGqvjDIpV1aN33NY1gxxlB7wC51U4Q83tG1sUGDyGrMHKmPpAOHA98OMsHC0xA_XFPUyhmXqQnMbNhIoZxPSW8er5pnPWdpSJ-E3cXR968jP_9PmdBTD4h-TcU6TDZnoFMwyqc9d5YwL2TbZtCR0FRZQ2"
              ].map((img, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-primary-600 hover:scale-110 transition-all border border-slate-800">
                  <img src={img} alt="Social" className="w-6 h-6 object-contain filter invert opacity-80" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-white/90">Enlaces Rápidos</h3>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:w-3 transition-all"></span> Inicio
              </a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:w-3 transition-all"></span> Quiénes Somos
              </a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:w-3 transition-all"></span> Áreas de Práctica
              </a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:w-3 transition-all"></span> Blog Jurídico
              </a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2 group">
                <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:w-3 transition-all"></span> Contacto
              </a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-white/90">Contacto</h3>
            <ul className="space-y-6 text-slate-400 text-sm">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <span className="leading-relaxed">Calle Ario 5, Colonia Roma Sur, <br/> Cuauhtémoc, CDMX, CP 06760.</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <span>55 2454 8118 / 55 1798 4108</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <span>contacto@solucionesjuridicas.mx</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-white/90">Ubicación</h3>
            <div className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 h-40">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-transform group-hover:scale-105">
                <svg className="w-10 h-10 text-primary-600 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Ver en Google Maps</span>
              </a>
              {/* Optional static map placeholder effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-50 pointer-events-none"></div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-bold tracking-widest uppercase">
          <p>© 2024 Soluciones Jurídicas. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
