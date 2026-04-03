import { Heading, Button, Card, BrutalistAreaChart, BrutalistBarChart } from 'digidaw-brutalist-ui';

export default function AnalyticsPage() {
    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <Heading level={1} className="text-2xl font-black uppercase tracking-tight">Analytics</Heading>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Detailed performance metrics and insights.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">Last 7 Days</Button>
                    <Button variant="primary" size="sm">Last 30 Days</Button>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[
                    { label: 'Page Views', value: '142,839', change: '+24.5%' },
                    { label: 'Bounce Rate', value: '32.4%', change: '-5.2%' },
                    { label: 'Avg. Session', value: '4m 32s', change: '+18%' },
                ].map((stat) => (
                    <Card key={stat.label} title={stat.label} className="!bg-white">
                        <div className="p-1">
                            <p className="text-2xl font-black">{stat.value}</p>
                            <p className="text-[11px] font-bold text-green-600 mt-2">{stat.change}</p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                <BrutalistAreaChart
                    title="Traffic Overview"
                    data={[
                        { label: 'Jan', value: 4000 },
                        { label: 'Feb', value: 3000 },
                        { label: 'Mar', value: 2000 },
                        { label: 'Apr', value: 2780 },
                        { label: 'May', value: 1890 },
                        { label: 'Jun', value: 2390 },
                    ]}
                    dataKey="value"
                    color="#FFC658"
                />
                <BrutalistBarChart
                    title="Conversion Rate"
                    data={[
                        { label: 'Organic', value: 35 },
                        { label: 'Direct', value: 20 },
                        { label: 'Referral', value: 15 },
                        { label: 'Social', value: 30 },
                    ]}
                    dataKey="value"
                    color="#8884d8"
                />
            </div>

            {/* Top Pages */}
            <div className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="px-5 py-4 border-b-2 border-zinc-100">
                    <Heading level={3} className="text-sm font-black uppercase tracking-tight">Top Pages</Heading>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="bg-brand-yellow border-b-2 border-black">
                            <th className="text-left text-[11px] font-black uppercase px-5 py-2.5">Page</th>
                            <th className="text-left text-[11px] font-black uppercase px-5 py-2.5">Views</th>
                            <th className="text-left text-[11px] font-black uppercase px-5 py-2.5">Bounce</th>
                            <th className="text-left text-[11px] font-black uppercase px-5 py-2.5">Avg. Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { page: '/dashboard', views: '12,450', bounce: '22%', time: '5m 12s' },
                            { page: '/products', views: '8,320', bounce: '35%', time: '3m 45s' },
                            { page: '/pricing', views: '6,120', bounce: '28%', time: '4m 08s' },
                            { page: '/about', views: '4,890', bounce: '42%', time: '2m 30s' },
                            { page: '/blog', views: '3,650', bounce: '38%', time: '6m 22s' },
                        ].map((row) => (
                            <tr key={row.page} className="border-b border-zinc-100 hover:bg-zinc-50">
                                <td className="px-5 py-3 text-sm font-bold">{row.page}</td>
                                <td className="px-5 py-3 text-sm font-semibold text-zinc-500">{row.views}</td>
                                <td className="px-5 py-3 text-sm font-semibold text-zinc-500">{row.bounce}</td>
                                <td className="px-5 py-3 text-sm font-semibold text-zinc-500">{row.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}
