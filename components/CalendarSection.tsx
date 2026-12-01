import React from 'react';
import { useTranslation } from 'react-i18next';

const CALENDAR_EMBED = 'https://calendar.google.com/calendar/embed?src=b005e02f2c2869dc1cdf9e722bb879199729293ac048ba1dd033d4e57a6fdfb6%40group.calendar.google.com&ctz=Europe%2FRome';

export const CalendarSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="calendar" className="py-16 md:py-28 bg-sardinia-cream">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="reveal text-center mb-10">
          <p className="text-sardinia-terra text-[11px] tracking-[0.25em] uppercase mb-4">Disponibilità</p>
          <h2 className="font-serif text-sardinia-dark font-light leading-tight mb-4" style={{ fontSize: 'clamp(32px,4vw,48px)' }}>
            {t('calendar.title') || 'Calendario disponibilità'}
          </h2>
          <p className="text-sardinia-muted text-sm leading-relaxed max-w-2xl mx-auto">
            {t('calendar.subtitle') || 'Consulta le date disponibili in tempo reale.'}
          </p>
        </div>

        <div className="reveal border border-sardinia-sand bg-white overflow-hidden">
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

        <div className="mt-8 text-center text-sm text-sardinia-muted reveal">
          Le date evidenziate sono già prenotate. Contattaci per verificare la disponibilità esatta.
        </div>
      </div>
    </section>
  );
};
