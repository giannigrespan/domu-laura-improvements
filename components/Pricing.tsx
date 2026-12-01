import React from 'react';

export const Pricing: React.FC = () => {
  const summer = [
    { month: 'Giugno', price: '€100', emoji: '☀️' },
    { month: 'Luglio', price: '€130', emoji: '🍦' },
    { month: 'Agosto', price: '€150', emoji: '🔥' },
    { month: 'Settembre', price: '€100', emoji: '🌅' },
  ];

  return (
    <section id="pricing" className="py-16 md:py-28 bg-sardinia-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="reveal text-center mb-12">
          <p className="text-sardinia-terra text-[11px] tracking-[0.25em] uppercase mb-3">Tariffe</p>
          <h2 className="font-serif text-sardinia-dark font-light leading-tight mb-3" style={{ fontSize: 'clamp(32px,4vw,48px)' }}>
            Sapore di Sale: il tuo “Prezzo Amico”
          </h2>
          <p className="text-sardinia-muted italic text-sm">Goditi il relax, al resto pensiamo noi.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Altri periodi */}
          <div className="border border-sardinia-sand bg-white p-6 reveal">
            <h3 className="font-serif text-lg text-sardinia-dark mb-4 flex items-center gap-2">🐚 Altri periodi</h3>
            <div className="space-y-3 text-sm">
              <div><span className="font-medium">Primavera</span> (Mar–Mag): <span className="text-sardinia-terra font-medium">€60–€80</span></div>
              <div><span className="font-medium">Autunno</span> (Ott–Nov): <span className="text-sardinia-terra font-medium">€60–€75</span></div>
              <div><span className="font-medium">Inverno</span> (Dic–Feb): <span className="text-sardinia-terra font-medium">€50</span></div>
            </div>
          </div>

          {/* Calendario stagionale */}
          <div className="border border-sardinia-sand bg-white p-6 reveal">
            <h3 className="font-serif text-lg text-sardinia-dark mb-4 text-center">Calendario stagionale<br/><span className="text-xs font-normal tracking-wider uppercase text-sardinia-muted">(Prezzo per notte)</span></h3>
            <div className="space-y-3">
              {summer.map((s) => (
                <div key={s.month} className="flex justify-between items-center text-sm">
                  <span className="font-medium">{s.emoji} {s.month}</span>
                  <span className="font-serif text-xl text-sardinia-terra">{s.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Supplementi */}
          <div className="border border-sardinia-sand bg-white p-6 reveal">
            <h3 className="font-serif text-lg text-sardinia-dark mb-4 flex items-center gap-2">👥 Più siamo, meglio è!</h3>
            <div className="space-y-3 text-sm">
              <div>Fino a 4 ospiti: <span className="text-sardinia-terra font-medium">+€50</span></div>
              <div>Fino a 6 ospiti: <span className="text-sardinia-terra font-medium">+€100</span></div>
            </div>
          </div>
        </div>

        <div className="border border-sardinia-sand bg-white p-5 text-center text-sm text-sardinia-muted reveal">
          ✨ Tutto incluso: Elettricità, Gas, Ombrellone, Sdraiette, Teli mare, Borsa frigo
        </div>

        <div className="mt-10 text-center reveal">
          <a href="#contact" className="inline-flex items-center gap-3 bg-sardinia-terra text-white px-8 py-4 text-xs tracking-widest uppercase font-medium hover:bg-sardinia-accent transition-colors">
            Richiedi preventivo →
          </a>
        </div>
      </div>
    </section>
  );
};
