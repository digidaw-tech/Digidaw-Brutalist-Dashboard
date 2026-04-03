import { TrendingUp, Users, CreditCard, Activity, Clock } from 'lucide-react';
import {
    MetricCard,
} from '../components';
import { Alert, Table, Heading, Button, Avatar, BrutalistBarChart } from 'digidaw-brutalist-ui';

// ── Page Header Component ──────────────────────────
function PageHeader({ title, subtitle, actions }: {
    title: string;
    subtitle: string;
    actions?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
            <div>
                <Heading level={1} className="text-2xl font-black uppercase tracking-tight">{title}</Heading>
                <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">{subtitle}</p>
            </div>
            {actions && <div className="flex gap-2">{actions}</div>}
        </div>
    );
}

// ── Overview Page ──────────────────────────────────
export default function OverviewPage() {
    return (
        <>
            <Alert variant="warning" className="mb-0">
                SYSTEM MAINTENANCE SCHEDULED FOR 2:00 AM UTC. PLEASE SAVE YOUR WORK.
            </Alert>

            <PageHeader
                title="Dashboard Overview"
                subtitle="Welcome back, Alex. Here's what's happening today."
                actions={
                    <>
                        <Button variant="outline" size="sm" onClick={() => alert('Exporting data as CSV...')}>
                            Export Data
                        </Button>
                        <Button variant="primary" size="sm" onClick={() => alert('Opening Create Wizard...')}>
                            Create New
                        </Button>
                    </>
                }
            />

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <MetricCard
                    title="Total Revenue"
                    value="$45,231.89"
                    change="+18.2% vs last month"
                    trend="up"
                    icon={TrendingUp}
                    accentColor="bg-brand-yellow"
                />
                <MetricCard
                    title="Active Users"
                    value="+2,350"
                    change="+4.1% vs last month"
                    trend="up"
                    icon={Users}
                    accentColor="bg-zinc-200"
                />
                <MetricCard
                    title="Sales"
                    value="+12,234"
                    change="+12% vs last month"
                    trend="up"
                    icon={CreditCard}
                    accentColor="bg-brand-yellow"
                />
                <MetricCard
                    title="Active Now"
                    value="+573"
                    change="-2% vs last month"
                    trend="down"
                    icon={Activity}
                    accentColor="bg-accent-red"
                />
            </div>

            {/* Chart + Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="lg:col-span-2">
                    <BrutalistBarChart
                        title="Revenue Overview"
                        data={[
                            { label: 'Jan', value: 400 },
                            { label: 'Feb', value: 300 },
                            { label: 'Mar', value: 600 },
                            { label: 'Apr', value: 800 },
                            { label: 'May', value: 500 },
                            { label: 'Jun', value: 900 },
                        ]}
                        dataKey="value"
                        color="#FFD000"
                        height={350}
                    />
                </div>
                <div className="lg:col-span-1 border-3 border-black bg-white shadow-[4px_4px_0px_0px_#000] overflow-hidden">
                    <div className="px-5 py-4 border-b-2 border-zinc-100 flex justify-between items-center bg-zinc-50">
                        <Heading level={3} className="text-sm font-black uppercase tracking-tight">Recent Activity</Heading>
                        <Clock className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div className="divide-y-2 divide-zinc-100">
                        {[
                            { id: '1', user: 'Adam Richman', action: 'created a new pipeline', time: '2m', color: 'primary' },
                            { id: '2', user: 'Clara Smith', action: 'updated their profile', time: '15m', color: 'yellow' },
                            { id: '3', user: 'Ryan Williams', action: 'joined community', time: '1h', color: 'secondary' },
                            { id: '4', user: 'Maria Brown', action: 'completed project #4', time: '3h', color: 'danger' },
                        ].map((item) => (
                            <div key={item.id} className="p-4 flex gap-3 hover:bg-zinc-50 transition-colors group cursor-pointer">
                                <Avatar initials={item.user.charAt(0)} size="sm" variant={item.color as any} />
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <p className="text-sm font-black truncate group-hover:text-brand-yellow transition-colors">{item.user}</p>
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase whitespace-nowrap ml-2">{item.time}</span>
                                    </div>
                                    <p className="text-[11px] font-semibold text-zinc-500 leading-tight mt-0.5">{item.action}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-3 border-t-2 border-zinc-100 bg-zinc-50 text-center">
                        <button className="text-[10px] font-black uppercase hover:underline decoration-2">View All Activity →</button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="px-5 py-4 border-b-2 border-zinc-100 flex justify-between items-center">
                    <Heading level={3} className="text-sm font-black uppercase tracking-tight">Recent Transactions</Heading>
                </div>
                <Table
                    columns={[
                        { key: 'customer', header: 'Customer' },
                        { key: 'amount', header: 'Amount' },
                        { key: 'status', header: 'Status' }
                    ]}
                    data={[
                        { id: 1, customer: 'Liam Hudson', amount: '+$1,099.00', status: 'completed' },
                        { id: 2, customer: 'Clara Smith', amount: '+$899.00', status: 'completed' },
                        { id: 3, customer: 'Noah Williams', amount: '+$799.00', status: 'failed' },
                    ]}
                />
            </div>
        </>
    );
}
