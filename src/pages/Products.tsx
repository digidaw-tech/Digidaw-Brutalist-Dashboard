import { Plus, Eye, Trash } from 'lucide-react';
import { useState } from 'react';
import { Modal, Button, Badge, Input } from 'digidaw-brutalist-ui';

interface Product {
    id: number;
    name: string;
    category: string;
    price: string;
    stock: number;
    status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

const initialProducts: Product[] = [
    { id: 1, name: 'Brutalist Template Pro', category: 'Templates', price: '$49.00', stock: 999, status: 'in-stock' },
    { id: 2, name: 'Dashboard UI Kit', category: 'UI Kits', price: '$79.00', stock: 999, status: 'in-stock' },
    { id: 3, name: 'Icon Pack Vol.1', category: 'Icons', price: '$19.00', stock: 12, status: 'low-stock' },
    { id: 5, name: 'Component Library', category: 'Libraries', price: '$39.00', stock: 999, status: 'in-stock' },
    { id: 6, name: 'Motion Pack', category: 'Animations', price: '$29.00', stock: 45, status: 'in-stock' },
];

function statusColor(status: Product['status']) {
    switch (status) {
        case 'in-stock': return 'yellow';
        case 'low-stock': return 'primary';
        case 'out-of-stock': return 'danger';
        default: return 'secondary';
    }
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', category: '', price: '' });

    const handleDelete = (id: number) => {
        if (confirm('Delete this product?')) {
            setProducts(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleAddSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.price) return;

        const newProduct: Product = {
            id: Date.now(),
            name: formData.name,
            category: formData.category || 'Uncategorized',
            price: formData.price.startsWith('$') ? formData.price : `$${formData.price}`,
            stock: 100,
            status: 'in-stock',
        };

        setProducts([newProduct, ...products]);
        setFormData({ name: '', category: '', price: '' });
        setIsAddModalOpen(false);
    };

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-black uppercase tracking-tight">Products</h1>
                    <p className="text-[13px] text-zinc-400 font-semibold mt-0.5">Manage your product catalog.</p>
                </div>
                <Button onClick={() => setIsAddModalOpen(true)} variant="primary">
                    <Plus className="w-3.5 h-3.5 mr-2" strokeWidth={3} /> Add Product
                </Button>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                    <div key={p.id} className="bg-white border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#000] transition-all flex flex-col group">
                        {/* Product header */}
                        <div className="h-28 bg-zinc-100 border-b-2 border-black flex items-center justify-center relative">
                            <div className="w-14 h-14 bg-brand-yellow border-2 border-black flex items-center justify-center text-xl font-black uppercase shadow-[2px_2px_0px_0px_#000]">
                                {p.name.charAt(0)}
                            </div>
                            <button
                                onClick={() => handleDelete(p.id)}
                                className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center border-2 border-transparent bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity hover:!bg-red-50 hover:!border-black text-zinc-400 hover:text-red-500 shadow-sm"
                            >
                                <Trash className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                            <div className="mb-2">
                                <h3 className="text-sm font-black">{p.name}</h3>
                                <p className="text-[11px] text-zinc-400 font-semibold">{p.category}</p>
                            </div>
                            <div className="flex justify-between items-center mt-auto pt-3 pb-4">
                                <span className="text-lg font-black">{p.price}</span>
                                <Badge variant={statusColor(p.status) as any}>
                                    {p.status.replace('-', ' ')}
                                </Badge>
                            </div>
                            <Button variant="outline" className="w-full">
                                <Eye className="w-3.5 h-3.5 mr-2" /> View Details
                            </Button>
                        </div>
                    </div>
                ))}
                {products.length === 0 && (
                    <div className="col-span-full py-12 text-center text-zinc-500 font-bold border-2 border-dashed border-zinc-300">
                        No products found. Add some!
                    </div>
                )}
            </div>

            {/* Add Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Product">
                <form onSubmit={handleAddSubmit} className="space-y-4 pt-2">
                    <Input
                        required
                        label="Product Name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <Input
                        label="Category"
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <Input
                        required
                        label="Price"
                        placeholder="49.00"
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                        className="bg-white shadow-[2px_2px_0px_0px_#000]"
                    />
                    <div className="pt-2">
                        <Button type="submit" className="w-full">Save Product</Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
