import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

// ── Types ──────────────────────────────────────────
export interface DashboardLayoutProps {
    children?: ReactNode;
}

// ── Component ──────────────────────────────────────
export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-white">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <TopBar />
                <main className="flex-1 p-6 bg-zinc-50/50 overflow-y-auto">
                    {children || <Outlet />}
                </main>
            </div>
        </div>
    );
}
