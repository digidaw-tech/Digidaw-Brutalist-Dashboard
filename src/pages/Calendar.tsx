import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Heading, Button, Calendar } from 'digidaw-brutalist-ui';

// ── Types ──────────────────────────────────────────
export default function CalendarPage() {
    const calendarEvents = [
        { date: new Date(2026, 3, 3), title: 'Team Standup', color: 'yellow' as const },
        { date: new Date(2026, 3, 8), title: 'Client Call', color: 'primary' as const },
        { date: new Date(2026, 3, 12), title: 'Sprint Review', color: 'yellow' as const },
        { date: new Date(2026, 3, 15), title: 'Release Day', color: 'danger' as const },
        { date: new Date(2026, 3, 20), title: 'Workshop', color: 'yellow' as const },
        { date: new Date(2026, 3, 25), title: 'Q2 Planning', color: 'secondary' as const },
    ];

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <Heading level={1} className="text-2xl font-black uppercase tracking-tight">Calendar</Heading>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Schedule and upcoming events.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon">
                        <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="text-sm font-black uppercase px-4">April 2026</span>
                    <Button variant="outline" size="icon">
                        <ChevronRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <Calendar events={calendarEvents} className="shadow-[4px_4px_0px_0px_#000]" />

            <div className="mt-6 bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="px-5 py-4 border-b-2 border-zinc-100">
                    <Heading level={3} className="text-sm font-black uppercase tracking-tight">Upcoming Events</Heading>
                </div>
                <div className="divide-y divide-zinc-100">
                    {calendarEvents.map((ev, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-zinc-50">
                            <div className={`w-3 h-3 border border-black flex-shrink-0 ${ev.color === 'yellow' ? 'bg-brand-yellow' : ev.color === 'primary' ? 'bg-accent-blue' : ev.color === 'danger' ? 'bg-accent-red' : 'bg-black'}`} />
                            <div className="flex-1">
                                <p className="text-sm font-bold">{ev.title}</p>
                                <p className="text-[11px] text-zinc-400 font-semibold">{ev.date.toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
