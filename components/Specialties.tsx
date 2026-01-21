
import React from 'react';

const SpecialtyCard: React.FC<{ title: string, desc: string, icon: React.ReactNode }> = ({ title, desc, icon }) => (
  <div className="reveal bg-white p-10 rounded-[2rem] border border-slate-100 hover:border-primary-200 hover:shadow-[0_30px_60px_-15px_rgba(30,58,138,0.1)] transition-all duration-500 group">
    <div className="w-16 h-16 bg-slate-50 text-primary-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 group-hover:-translate-y-2">
      {icon}
    </div>
    <h3 className="text-2xl font-display font-bold mb-4 text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed mb-8 text-sm md:text-base">
      {desc}
    </p>
    <a href="#" className="inline-flex items-center gap-2 text-primary-600 font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all group/link">
      Saber más
      <svg className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
    </a>
  </div>
);

const Specialties: React.FC = () => {
  const data = [
    {
      title: "Derecho Familiar",
      desc: "Divorcios, pensiones alimenticias, custodias y sucesiones con enfoque humano y profesional.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
    },
    {
      title: "Derecho Civil",
      desc: "Contratos, arrendamientos, juicios hipotecarios y responsabilidad civil con expertos dedicados.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
    },
    {
      title: "Derecho Mercantil",
      desc: "Cobranza judicial, títulos de crédito y litigios comerciales complejos para proteger tu patrimonio.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
    },
    {
      title: "Derecho Penal",
      desc: "Defensa penal especializada y atención en ministerios públicos las 24 horas para casos urgentes.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
    },
    {
      title: "Derecho Corporativo",
      desc: "Constitución de empresas, actas de asamblea y consultoría legal estratégica para tu negocio.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
    },
    {
      title: "Fiscal y Adm.",
      desc: "Amparos contra actos de autoridad, créditos fiscales y defensa robusta ante auditorías del SAT.",
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 14v20m4-20v20m4-20v20m4-20v20M2 14l10-10 10 10M3 24h18a1 1 0 001-1V14a1 1 0 00-1-1H3a1 1 0 00-1 1v9a1 1 0 001 1z"></path></svg>
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 space-y-6 reveal active">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">Nuestras Especialidades</h2>
          <div className="w-24 h-1.5 bg-primary-600 mx-auto rounded-full"></div>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Contamos con especialistas en cada rama del derecho para garantizarte <br className="hidden md:block" /> la mejor protección y resultado legal.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {data.map((item, idx) => (
            <SpecialtyCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
