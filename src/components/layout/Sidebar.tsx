import { NavLink, useLocation } from 'react-router-dom';
import { Badge } from 'digidaw-brutalist-ui';
import {
    LayoutDashboard, BarChart3, Users, CreditCard,
    Package, Settings, FileText, Calendar, HelpCircle,
    LogOut, Zap, type LucideIcon,
} from 'lucide-react';

// ── Types ──────────────────────────────────────────
export interface NavItem {
    icon: LucideIcon;
    label: string;
    path: string;
    badge?: string;
    badgeVariant?: 'danger' | 'primary' | 'secondary' | 'yellow';
}

export interface SidebarProps {
    navItems?: NavItem[];
    userName?: string;
    userRole?: string;
    plan?: string;
}

// ── Default Nav Items ──────────────────────────────
const defaultNavItems: NavItem[] = [
    { icon: LayoutDashboard, label: 'Overview', path: '/' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: Users, label: 'Customers', path: '/customers', badge: '12', badgeVariant: 'danger' },
    { icon: CreditCard, label: 'Transactions', path: '/transactions' },
    { icon: Package, label: 'Products', path: '/products', badge: 'New', badgeVariant: 'yellow' },
    { icon: FileText, label: 'Invoices', path: '/invoices' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

// ── Component ──────────────────────────────────────
export default function Sidebar({
    navItems = defaultNavItems,
    userName: _userName = 'Alex Corp.',
    userRole: _userRole = 'Admin',
    plan = 'PRO PLAN',
}: SidebarProps) {
    const location = useLocation();

    return (
        <aside className="w-56 h-screen sticky top-0 bg-white border-r-3 border-black flex flex-col justify-between py-5 px-3 overflow-y-auto">
            {/* Logo */}
            <div>
                <div className="flex items-center gap-2.5 px-3 mb-8">
                    <div className="w-8 h-8 bg-brand-yellow flex items-center justify-center border-2 border-black">
                        <Zap className="text-black w-4 h-4" strokeWidth={3} />
                    </div>
                    <span className="text-base font-black tracking-tight uppercase">
                        Digidaw
                    </span>
                </div>

                {/* Navigation */}
                <nav className="space-y-0.5">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={`
                  flex items-center gap-2.5 px-3 py-2 text-[13px] font-bold transition-all relative
                  ${isActive
                                        ? 'bg-brand-yellow text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]'
                                        : 'border-2 border-transparent text-zinc-500 hover:text-black hover:bg-zinc-50'
                                    }
                `}
                            >
                                <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={isActive ? 2.5 : 2} />
                                <span className="flex-1">{item.label}</span>
                                {item.badge && (
                                    <Badge variant={item.badgeVariant || 'primary'} className="text-[10px] px-1.5 py-0 leading-tight">
                                        {item.badge}
                                    </Badge>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Footer */}
            <div className="space-y-3 px-1">
                {/* Plan Badge */}
                <div className="bg-zinc-100 border-2 border-black p-3">
                    <p className="text-[10px] font-black uppercase text-zinc-400 mb-1">Current Plan</p>
                    <p className="text-sm font-black">{plan}</p>
                    <div className="w-full bg-zinc-200 h-1.5 mt-2 border border-black">
                        <div className="bg-brand-yellow h-full w-3/4" />
                    </div>
                    <button className="mt-2 w-full text-[11px] font-black uppercase bg-brand-yellow border-2 border-black px-2 py-1.5 shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#000] transition-all">
                        Upgrade Now
                    </button>
                </div>

                {/* Help & Logout */}
                <div className="border-t-2 border-zinc-100 pt-2 space-y-0.5">
                    <a href="#" className="flex items-center gap-2 px-3 py-2 text-[13px] text-zinc-400 hover:text-black font-semibold transition-colors">
                        <HelpCircle className="w-4 h-4" /> Help & Support
                    </a>
                    <a href="#" className="flex items-center gap-2 px-3 py-2 text-[13px] text-red-400 hover:text-red-600 font-semibold transition-colors">
                        <LogOut className="w-4 h-4" /> Logout
                    </a>
                </div>
            </div>
        </aside>
    );
}
