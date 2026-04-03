import { FileText, Download, Send, Plus, Check, Trash } from 'lucide-react';
import { useState } from 'react';
import { Modal, Button, Table, Badge, Input } from 'digidaw-brutalist-ui';

interface Invoice {
    id: string;
    client: string;
    amount: string;
    status: 'paid' | 'sent' | 'draft' | 'overdue';
    date: string;
}

const initialInvoices: Invoice[] = [
    { id: 'INV-001', client: 'Liam Hudson', amount: '$1,099.00', status: 'paid', date: '2026-03-28' },
    { id: 'INV-002', client: 'Clara Smith', amount: '$899.00', status: 'sent', date: '2026-03-27' },
    { id: 'INV-003', client: 'Noah Williams', amount: '$2,100.00', status: 'overdue', date: '2026-03-15' },
    { id: 'INV-004', client: 'Dana Brown', amount: '$1,299.00', status: 'paid', date: '2026-03-12' },
    { id: 'INV-005', client: 'Eko Prasetyo', amount: '$450.00', status: 'draft', date: '2026-03-28' },
    { id: 'INV-006', client: 'Siti Aminah', amount: '$670.00', status: 'paid', date: '2026-03-10' },
];

function statusVariant(s: Invoice['status']) {
    switch (s) {
        case 'paid': return 'yellow';
        case 'sent': return 'primary';
        case 'draft': return 'secondary';
        case 'overdue': return 'danger';
    }
}

export default function InvoicesPage() {
    const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ client: '', amount: '' });

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.client || !formData.amount) return;

        const newId = `INV-${String(invoices.length + 1).padStart(3, '0')}`;
        const newInvoice: Invoice = {
            id: newId,
            client: formData.client,
            amount: formData.amount.startsWith('$') ? formData.amount : `$${formData.amount}`,
            status: 'draft',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };

        setInvoices([newInvoice, ...invoices]);
        setFormData({ client: '', amount: '' });
        setIsModalOpen(false);
    };

    const handleMarkPaid = (id: string) => {
        setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: 'paid' } : inv));
    };

    const handleDelete = (id: string) => {
        if (confirm('Delete this invoice forever?')) {
            setInvoices(invoices.filter(inv => inv.id !== id));
        }
    };

    const tableColumns = [
        {
            key: 'invoice',
            header: 'Invoice',
            render: (_: any, inv: Invoice) => (
                <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm font-black">{inv.id}</span>
                </div>
            )
        },
        { key: 'client', header: 'Client' },
        { key: 'amount', header: 'Amount' },
        {
            key: 'status',
            header: 'Status',
            render: (_: any, inv: Invoice) => (
                <Badge variant={statusVariant(inv.status) as any}>{inv.status}</Badge>
            )
        },
        { key: 'date', header: 'Date' },
        {
            key: 'actions',
            header: 'Actions',
            render: (_: any, inv: Invoice) => (
                <div className="flex gap-1">
                    {inv.status !== 'paid' && (
                        <button onClick={() => handleMarkPaid(inv.id)} className="w-7 h-7 border-2 border-transparent hover:border-black text-green-500 bg-green-50 flex items-center justify-center shadow-sm" title="Mark Paid">
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </button>
                    )}
                    <button className="w-7 h-7 border-2 border-transparent hover:border-black flex items-center justify-center text-zinc-500 hover:bg-zinc-100 shadow-sm" title="Send">
                        <Send className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 border-2 border-transparent hover:border-black flex items-center justify-center text-zinc-500 hover:bg-zinc-100 shadow-sm" title="Download">
                        <Download className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(inv.id)} className="w-7 h-7 border-2 border-transparent hover:border-black flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 shadow-sm" title="Delete">
                        <Trash className="w-3.5 h-3.5" />
                    </button>
                </div>
            )
        }
    ];

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tight">Invoices</h1>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Create and manage client invoices.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} variant="primary">
                    <Plus className="w-3.5 h-3.5 mr-2" strokeWidth={3} /> New Invoice
                </Button>
            </div>

            <Table columns={tableColumns} data={invoices} />

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Invoice">
                <form onSubmit={handleCreate} className="space-y-4 pt-2">
                    <Input
                        required
                        label="Client Name"
                        value={formData.client}
                        onChange={e => setFormData({ ...formData, client: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <Input
                        required
                        label="Amount"
                        value={formData.amount}
                        onChange={e => setFormData({ ...formData, amount: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <div className="pt-2">
                        <Button type="submit" className="w-full">Save Draft</Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
