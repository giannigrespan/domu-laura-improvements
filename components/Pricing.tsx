import React from 'react';
import { useTranslation } from 'react-i18next';

export const Pricing: React.FC = () => {
  const { t } = useTranslation();

  const seasons = [
    { name: 'Bassa stagione', period: 'Feb – Mag / Ott – Nov', price: 'da €70/notte', note: 'Ideale per relax e smart working' },
    { name: 'Media stagione', period: 'Giu / Set', price: 'da €110/notte', note: 'Mare e clima perfetti' },
    { name: 'Alta stagione', period: 'Lug – Ago', price: 'da €150/notte', note: 'Prenota in anticipo' },
  ];

  return (
    <section id="pricing" className="py-16 md:py-28 bg-sardinia-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="reveal">
          <p className="text-sardinia-terra text-[11px] tracking-[0.25em] uppercase mb-4">Tariffe</p>
          <h2 className="font-serif text-sardinia-dark font-light leading-tight mb-6" style={{ fontSize: 'clamp(32px,4vw,48px)' }}>
            Prezzi indicativi
          </h2>
          <p className="text-sardinia-muted text-sm leading-relaxed mb-12 max-w-2xl">
            Prezzi a partire da, per appartamento (max 4 ospiti). Contattaci per un preventivo personalizzato. Pulizie finali e biancheria incluse.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {seasons.map((s) => (
            <div key={s.name} className="border border-sardinia-sand bg-white p-8 reveal">
              <h3 className="font-serif text-xl text-sardinia-dark mb-2">{s.name}</h3>
              <p className="text-sardinia-muted text-xs tracking-wider uppercase mb-4">{s.period}</p>
              <div className="font-serif text-3xl text-sardinia-terra mb-3">{s.price}</div>
              <p className="text-sardinia-muted text-sm">{s.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal">
          <a href="#contact" className="inline-flex items-center gap-3 bg-sardinia-terra text-white px-8 py-4 text-xs tracking-widest uppercase font-medium hover:bg-sardinia-accent transition-colors">
            Richiedi preventivo →
          </a>
        </div>
      </div>
    </section>
  );
};
