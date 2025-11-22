import { ChatPanel } from '@/components/ChatPanel';
import { EventCard } from '@/components/events/EventCard';
import { chatHistory, signals } from '@/data/signals';

export default function EventsPage() {
  return (
    <div className="flex h-[calc(100vh-3rem)] gap-6">
      <section className="flex flex-col flex-[1.618] h-full">
        <div className="flex items-center justify-between pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Field intelligence</p>
            <h1 className="text-2xl font-semibold text-slate-900">Event watchlist</h1>
          </div>
          <span className="badge bg-slate-100 text-slate-700">
            {signals.length} total events
          </span>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto pr-3">
          {signals.map((signal) => (
            <EventCard key={signal.id} signal={signal} />
          ))}
        </div>
      </section>
      <aside className="flex flex-col flex-1 h-full">
        <div className="flex items-center justify-between pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Analyst channel</p>
            <h2 className="text-lg font-semibold text-slate-900">Chat workspace</h2>
          </div>
        </div>
        <div className="flex-1 h-full">
          <ChatPanel history={chatHistory} />
        </div>
      </aside>
    </div>
  );
}
