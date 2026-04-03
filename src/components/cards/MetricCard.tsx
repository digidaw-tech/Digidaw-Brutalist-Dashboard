import { type LucideIcon } from 'lucide-react';
import { Card, Heading } from 'digidaw-brutalist-ui';

export interface MetricCardProps {
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon: LucideIcon;
    accentColor?: string;
}

export default function MetricCard({
    title,
    value,
    change,
    trend,
    icon: Icon,
    accentColor = 'bg-brand-yellow',
}: MetricCardProps) {
    const trendTextColor = trend === 'up' ? 'text-green-600' : 'text-red-500';

    return (
        <Card title={title.toUpperCase()} className="hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#000] transition-all overflow-hidden group !p-5">
            <div className="flex justify-between items-end mt-2">
                <div>
                    <Heading level={5} className="font-black text-black tracking-tight mb-2">{value}</Heading>
                    <div className={`inline-flex items-center gap-1 text-[10px] font-black ${trendTextColor} uppercase px-2 py-0.5 border-2 border-black bg-zinc-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                        {trend === 'up' ? '▲' : '▼'} {change}
                    </div>
                </div>
                <div className={`w-12 h-12 ${accentColor} border-3 border-black flex items-center justify-center group-hover:shadow-[4px_4px_0px_0px_#000] transition-all`}>
                    <Icon className="text-black w-6 h-6" strokeWidth={3} />
                </div>
            </div>
        </Card>
    );
}
