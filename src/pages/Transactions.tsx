import { Download, Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button, Table, Badge, Avatar } from 'digidaw-brutalist-ui';

export interface Transaction {
    id: number;
    customer: string;
    amount: string;
    status: 'completed' | 'pending' | 'failed';
    date: string;
}

const initialTransactions: Transaction[] = [
    { id: 1, customer: 'Liam Hudson', amount: '+$1,099.00', status: 'completed', date: '2026-03-28' },
    { id: 2, customer: 'Clara Smith', amount: '+$899.00', status: 'completed', date: '2026-03-27' },
    { id: 3, customer: 'Noah Williams', amount: '+$799.00', status: 'failed', date: '2026-03-26' },
    { id: 4, customer: 'Dana Brown', amount: '+$1,299.00', status: 'completed', date: '2026-03-25' },
    { id: 5, customer: 'Eko Prasetyo', amount: '+$450.00', status: 'pending', date: '2026-03-24' },
    { id: 6, customer: 'Siti Aminah', amount: '+$320.00', status: 'completed', date: '2026-03-23' },
    { id: 7, customer: 'Ryan Martinez', amount: '+$1,850.00', status: 'pending', date: '2026-03-22' },
    { id: 8, customer: 'Budi Setiawan', amount: '+$670.00', status: 'completed', date: '2026-03-21' },
    { id: 9, customer: 'Ana Garcia', amount: '+$2,100.00', status: 'completed', date: '2026-03-20' },
    { id: 10, customer: 'Maria Brown', amount: '+$540.00', status: 'failed', date: '2026-03-19' },
];

function statusColor(status: Transaction['status']) {
    switch (status) {
        case 'completed': return 'yellow';
        case 'pending': return 'secondary';
        case 'failed': return 'danger';
        default: return 'primary';
    }
}

export default function TransactionsPage() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending' | 'failed'>('all');

    const filteredData = useMemo(() => {
        let data = initialTransactions;
        if (statusFilter !== 'all') {
            data = data.filter(t => t.status === statusFilter);
        }
        if (search) {
            const q = search.toLowerCase();
            data = data.filter(t => t.customer.toLowerCase().includes(q));
        }
        return data;
    }, [search, statusFilter]);

    const totalInflow = filteredData
        .filter(t => t.status === 'completed')
        .reduce((acc, curr) => acc + parseInt(curr.amount.replace(/[^0-9]/g, '')) / 100, 0);

    const columns = [
        {
            key: 'customer',
            header: 'Customer',
            render: (_: any, tx: Transaction) => (
                <div className="flex items-center gap-3">
                    <Avatar initials={tx.customer.charAt(0)} size="sm" variant="secondary" />
                    <span className="text-sm font-bold">{tx.customer}</span>
                </div>
            )
        },
        { key: 'amount', header: 'Amount' },
        {
            key: 'status',
            header: 'Status',
            render: (_: any, tx: Transaction) => (
                <Badge variant={statusColor(tx.status) as any}>{tx.status}</Badge>
            )
        },
        { key: 'date', header: 'Date' }
    ];

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tight">Transactions</h1>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Complete transaction history and records.</p>
                </div>
                <div className="flex gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                        className="flex items-center gap-2 text-[11px] font-black uppercase px-3 py-2 border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#000] transition-all cursor-pointer outline-none appearance-none"
                    >
                        <option value="all">Filter: All</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                    </select>
                    <Button variant="primary">
                        <Download className="w-3.5 h-3.5 mr-2" strokeWidth={2.5} /> Export CSV
                    </Button>
                </div>
            </div>

            <div className="mb-4 relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by customer name..."
                    className="w-full pl-10 pr-4 py-2 text-sm font-semibold border-2 border-black bg-white focus:outline-none focus:border-brand-yellow shadow-[2px_2px_0px_0px_#000]"
                />
            </div>

            {/* Summary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_0px_#000]">
                    <p className="text-[11px] font-bold uppercase text-zinc-400">Filtered Inflow</p>
                    <p className="text-2xl font-black mt-1">${totalInflow.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_0px_#000]">
                    <p className="text-[11px] font-bold uppercase text-zinc-400">Count</p>
                    <p className="text-2xl font-black mt-1">{filteredData.length}</p>
                </div>
                <div className="bg-white border-3 border-black p-4 shadow-[4px_4px_0px_0px_#000]">
                    <p className="text-[11px] font-bold uppercase text-zinc-400">Failed Records</p>
                    <p className="text-2xl font-black mt-1 text-red-500">{filteredData.filter(t => t.status === 'failed').length}</p>
                </div>
            </div>

            <div className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000]">
                <div className="px-5 py-4 border-b-2 border-zinc-100">
                    <h3 className="text-sm font-black uppercase tracking-tight">Transactions List</h3>
                </div>
                <Table columns={columns} data={filteredData} />
            </div>
        </>
    );
}
