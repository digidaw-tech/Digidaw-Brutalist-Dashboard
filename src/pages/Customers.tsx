import { Search, Plus, Trash } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Modal, Button, Badge, Input, Select, Table, Avatar, Pagination } from 'digidaw-brutalist-ui';

// ── Types ──────────────────────────────────────────
export interface Customer {
    id: number;
    name: string;
    email: string;
    spent: string;
    orders: number;
    status: 'active' | 'inactive';
    joined: string;
}

const initialCustomers: Customer[] = [
    { id: 1, name: 'Liam Hudson', email: 'liam@example.com', spent: '$4,250', orders: 12, status: 'active', joined: 'Jan 2025' },
    { id: 2, name: 'Clara Smith', email: 'clara@example.com', spent: '$3,890', orders: 8, status: 'active', joined: 'Feb 2025' },
    { id: 3, name: 'Noah Williams', email: 'noah@example.com', spent: '$2,100', orders: 5, status: 'inactive', joined: 'Mar 2025' },
    { id: 4, name: 'Dana Brown', email: 'dana@example.com', spent: '$6,780', orders: 18, status: 'active', joined: 'Nov 2024' },
    { id: 5, name: 'Eko Prasetyo', email: 'eko@example.com', spent: '$1,450', orders: 3, status: 'active', joined: 'Apr 2025' },
    { id: 6, name: 'Siti Aminah', email: 'siti@example.com', spent: '$890', orders: 2, status: 'inactive', joined: 'May 2025' },
    { id: 7, name: 'Ryan Williams', email: 'ryan@example.com', spent: '$5,320', orders: 15, status: 'active', joined: 'Dec 2024' },
    { id: 8, name: 'Maria Brown', email: 'maria@example.com', spent: '$2,670', orders: 7, status: 'active', joined: 'Jun 2025' },
];

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', status: 'active' });

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this customer?')) {
            setCustomers(prev => prev.filter(c => c.id !== id));
        }
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email) return;

        const newCustomer: Customer = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            spent: '$0',
            orders: 0,
            status: formData.status as 'active' | 'inactive',
            joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        };

        setCustomers([newCustomer, ...customers]);
        setFormData({ name: '', email: '', status: 'active' });
        setIsAddModalOpen(false);
    };

    const filteredData = useMemo(() => {
        let data = customers;
        if (filter !== 'all') data = data.filter(c => c.status === filter);
        if (search) {
            const q = search.toLowerCase();
            data = data.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
        }
        return data;
    }, [customers, filter, search]);

    const tableColumns = [
        {
            key: 'customer',
            header: 'Customer',
            render: (_: any, c: Customer) => (
                <div className="flex items-center gap-3">
                    <Avatar initials={c.name.charAt(0)} size="sm" variant="secondary" />
                    <div>
                        <p className="text-sm font-bold leading-tight">{c.name}</p>
                        <p className="text-[11px] text-zinc-400">{c.email}</p>
                    </div>
                </div>
            )
        },
        { key: 'spent', header: 'Total Spent' },
        { key: 'orders', header: 'Orders' },
        {
            key: 'status',
            header: 'Status',
            render: (_: any, c: Customer) => (
                <Badge variant={c.status === 'active' ? 'yellow' : 'secondary'}>
                    {c.status}
                </Badge>
            )
        },
        { key: 'joined', header: 'Joined' },
        {
            key: 'actions',
            header: 'Actions',
            render: (_: any, c: Customer) => (
                <Button variant="danger" size="icon" onClick={() => handleDelete(c.id)}>
                    <Trash className="w-4 h-4" />
                </Button>
            )
        }
    ];

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tight">Customers</h1>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Manage and view all customer accounts.</p>
                </div>
                <Button onClick={() => setIsAddModalOpen(true)} variant="primary">
                    <Plus className="w-3.5 h-3.5 mr-2" strokeWidth={3} /> Add Customer
                </Button>
            </div>

            <div className="flex flex-wrap gap-3 mb-4 items-end">
                <div className="flex-1 min-w-[200px] max-w-xs relative bg-white border-2 border-black flex items-center pr-2 focus-within:border-brand-yellow">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search customers..."
                        className="w-full px-3 py-2 text-sm font-semibold focus:outline-none"
                    />
                </div>

                <div className="flex gap-2">
                    <Button variant={filter === 'all' ? 'primary' : 'outline'} onClick={() => setFilter('all')}>All</Button>
                    <Button variant={filter === 'active' ? 'primary' : 'outline'} onClick={() => setFilter('active')}>Active</Button>
                    <Button variant={filter === 'inactive' ? 'primary' : 'outline'} onClick={() => setFilter('inactive')}>Inactive</Button>
                </div>
            </div >

            <Table columns={tableColumns} data={filteredData} className="mb-6" />

            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Customer">
                <form onSubmit={handleAddSubmit} className="space-y-4 pt-2">
                    <Input
                        required
                        label="Full Name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <Input
                        required
                        type="email"
                        label="Email Address"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <Select
                        label="Account Status"
                        value={formData.status}
                        onChange={(val: string) => setFormData({ ...formData, status: val })}
                        options={[
                            { value: 'active', label: 'Active' },
                            { value: 'inactive', label: 'Inactive' }
                        ]}
                    />
                    <div className="pt-2">
                        <Button type="submit" className="w-full">Create Customer</Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
