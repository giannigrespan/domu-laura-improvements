import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const CALENDAR_ID = 'b005e02f2c2869dc1cdf9e722bb879199729293ac048ba1dd033d4e57a6fdfb6@group.calendar.google.com';
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';

interface Day { date: Date; occupied: boolean; currentMonth: boolean; }

export const CalendarSection: React.FC = () => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(new Date());
  const [days, setDays] = useState<Day[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, [current]);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const load = async () => {
    if (!API_KEY) { setLoading(false); return; }
    setLoading(true);
    const y = current.getFullYear(), m = current.getMonth();
    const first = new Date(y, m, 1);
    const last = new Date(y, m + 1, 0);
    const start = new Date(first);
    start.setDate(first.getDate() - (first.getDay() === 0 ? 6 : first.getDay() - 1));
    const end = new Date(last);
    end.setDate(last.getDate() + (last.getDay() === 0 ? 0 : 7 - last.getDay()));

    try {
      const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?key=${API_KEY}&timeMin=${start.toISOString()}&timeMax=${end.toISOString()}&singleEvents=true&orderBy=startTime`;
      const res = await fetch(url);
      const data = await res.json();
      const events = data.items || [];

      const occupied = new Set<string>();
      events.forEach((ev: any) => {
        const s = new Date(ev.start.date || ev.start.dateTime);
        const e = new Date(ev.end.date || ev.end.dateTime);
        if (ev.start.date) e.setDate(e.getDate() - 1);
        for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
          occupied.add(fmt(d));
        }
      });

      const list: Day[] = [];
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        list.push({
          date: new Date(d),
          occupied: occupied.has(fmt(d)),
          currentMonth: d.getMonth() === m,
        });
      }
      setDays(list);
    } catch {
      setDays([]);
    } finally {
      setLoading(false);
    }
  };

  const prev = () => setCurrent(new Date(current.getFullYear(), current.getMonth() - 1, 1));
  const next = () => setCurrent(new Date(current.getFullYear(), current.getMonth() + 1, 1));

  const month = current.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
  const weekdays = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];

  return (
    <section id="calendar" className="py-16 md:py-28 bg-sardinia-cream">
      <div className="max-w-3xl mx-auto px-6">
        <div className="reveal text-center mb-10">
          <p className="text-sardinia-terra text-[11px] tracking-[0.25em] uppercase mb-4">Disponibilità</p>
          <h2 className="font-serif text-sardinia-dark font-light leading-tight mb-2" style={{ fontSize: 'clamp(32px,4vw,48px)' }}>
            Calendario
          </h2>
          <p className="text-sardinia-muted text-sm">Solo occupato o libero — nessun dettaglio.</p>
        </div>

        <div className="reveal bg-white border border-sardinia-sand p-6">
          <div className="flex items-center justify-between mb-6">
            <button onClick={prev} className="text-sardinia-sea px-3 py-1">←</button>
            <h3 className="font-serif text-xl capitalize">{month}</h3>
            <button onClick={next} className="text-sardinia-sea px-3 py-1">→</button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs text-sardinia-muted mb-2">
            {weekdays.map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => (
              <div
                key={i}
                className={`aspect-square flex items-center justify-center text-sm
                  ${!day.currentMonth ? 'text-gray-300' : ''}
                  ${day.occupied ? 'bg-sardinia-sea/20 text-sardinia-sea font-medium' : 'bg-sardinia-cream/50'}
                `}
              >
                {day.date.getDate()}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-6 mt-6 text-xs text-sardinia-muted">
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-sardinia-sea/20 border border-sardinia-sea/30" /> Occupato</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-sardinia-cream/50 border border-sardinia-sand" /> Libero</div>
          </div>
        </div>

        {loading && <p className="text-center text-sm text-sardinia-muted mt-4">Caricamento…</p>}
        {!API_KEY && <p className="text-center text-sm text-red-600 mt-4">API key mancante. Imposta GOOGLE_API_KEY.</p>}
      </div>
    </section>
  );
};
