"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    FolderOpen,
    Users,
    Building2,
    Wallet,
    LogOut,
    Menu,
    X
} from "lucide-react";
import { useState } from "react";

const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Manajemen Arsip", href: "/dashboard/arsip", icon: FolderOpen },
    { name: "Portal SDM", href: "/dashboard/sdm", icon: Users },
    { name: "Sarana Prasarana", href: "/dashboard/sarpras", icon: Building2 },
    { name: "Laporan Keuangan", href: "/dashboard/keuangan", icon: Wallet },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar Container */}
            <aside className={`
                fixed top-0 left-0 h-screen bg-[#0f172a] text-white w-72 transition-transform duration-300 z-40
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0 border-r border-white/5 shadow-2xl
            `}>
                {/* Logo Area */}
                <div className="p-8 pb-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/10 overflow-hidden">
                        <img src="https://primagraha.ac.id/impact/img/upg.png" alt="UPG Logo" className="w-8 h-8 object-contain" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg tracking-tight leading-none">Internal System</h1>
                        <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase mt-1">Universitas Primagraha</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-1 mt-4">
                    <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Main Menu</p>
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`
                                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                                ${isActive
                                        ? "bg-primary-blue text-white shadow-lg shadow-blue-500/20 font-medium translate-x-1"
                                        : "text-slate-400 hover:text-white hover:bg-white/5"
                                    }
                                `}
                            >
                                <item.icon size={20} className={`${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white transition-colors'}`} />
                                <span>{item.name}</span>
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer / Logout */}
                <div className="absolute bottom-0 w-full p-4 border-t border-white/5 bg-[#0f172a]">
                    <button
                        onClick={() => router.push('/')}
                        className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full rounded-xl transition-colors group"
                    >
                        <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                        <span className="font-medium">Keluar Sistem</span>
                    </button>
                </div>
            </aside>

            {/* Overlay for Mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
