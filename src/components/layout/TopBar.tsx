import { Input } from 'digidaw-brutalist-ui';
import { Bell, Search } from 'lucide-react';

// ── Types ──────────────────────────────────────────
export interface TopBarProps {
    notificationCount?: number;
    userName?: string;
    userAvatar?: string;
}

// ── Component ──────────────────────────────────────
export default function TopBar({
    notificationCount = 3,
    userName = 'Alex Corp.',
}: TopBarProps) {
    return (
        <header className="flex items-center justify-between px-6 py-3 border-b-3 border-black bg-white sticky top-0 z-30">
            {/* Search */}
            <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" strokeWidth={2.5} />
                <Input
                    placeholder="Search everything..."
                    className="!pl-10 !text-sm !py-2 !border-2 !border-zinc-200 focus:!border-black !shadow-none !bg-zinc-50"
                />
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3">
                {/* Notification Bell */}
                <button className="relative w-10 h-10 bg-white border-2 border-black flex items-center justify-center hover:bg-zinc-50 transition-all">
                    <Bell className="w-4 h-4 text-black" strokeWidth={2.5} />
                    {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-red text-white text-[9px] font-black flex items-center justify-center border border-black rounded-full">
                            {notificationCount}
                        </span>
                    )}
                </button>

                {/* User */}
                <div className="flex items-center gap-2 pl-3 border-l-2 border-zinc-200">
                    <span className="text-sm font-bold text-zinc-700 hidden sm:block">{userName}</span>
                    <div className="w-8 h-8 bg-brand-yellow border-2 border-black flex items-center justify-center font-black text-xs text-black">
                        {userName.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    );
}
