import React from 'react';

const CALENDAR_EMBED = 'https://calendar.google.com/calendar/embed?src=b005e02f2c2869dc1cdf9e722bb879199729293ac048ba1dd033d4e57a6fdfb6%40group.calendar.google.com&ctz=Europe%2FRome&showTitle=0&showNav=0&showDate=0&showPrint=0&showTabs=0&showCalendars=0&showTz=0&mode=MONTH&height=600';

export const CalendarSection: React.FC = () => {
  return (
    <section id="calendar" className="py-16 md:py-28 bg-sardinia-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="reveal text-center mb-10">
          <p className="text-sardinia-terra text-[11px] tracking-[0.25em] uppercase mb-4">Disponibilità</p>
          <h2 className="font-serif text-sardinia-dark font-light leading-tight mb-4" style={{ fontSize: 'clamp(32px,4vw,48px)' }}>
            Calendario disponibilità
          </h2>
          <p className="text-sardinia-muted text-sm leading-relaxed max-w-2xl mx-auto">
            Date evidenziate = occupate. Contattaci per confermare.
          </p>
        </div>

        <div className="reveal border border-sardinia-sand bg-white overflow-hidden rounded">
          <iframe
            src={CALENDAR_EMBED}
            style={{ border: 0 }}
            width="100%"
            height="600"
            frameBorder="0"
            scrolling="no"
            title="Calendario disponibilità Domu Laura"
            className="w-full"
          />
        </div>

        <div className="mt-6 text-center text-xs text-sardinia-muted reveal">
          Per nascondere completamente i titoli degli eventi, rendi il calendario pubblico e abilita l’API Calendar sulla key, oppure usa un calendario custom.
        </div>
      </div>
    </section>
  );
};
