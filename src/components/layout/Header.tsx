"use client";

import { Bell, Search, UserCircle, Settings, ChevronDown } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100 px-8 h-20 flex items-center justify-between">
            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 w-96 focus-within:ring-2 focus-within:ring-primary-blue/10 focus-within:border-primary-blue transition-all">
                <Search size={18} className="text-gray-400 mr-3" />
                <input
                    type="text"
                    placeholder="Cari data, dokumen, atau pegawai..."
                    className="bg-transparent border-none outline-none text-sm w-full text-gray-600 placeholder:text-gray-400"
                />
            </div>

            <div className="flex items-center gap-6 ml-auto">
                {/* Notifications */}
                <button className="relative p-2 text-gray-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-all">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                </button>

                <button className="relative p-2 text-gray-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-all">
                    <Settings size={20} />
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 border-l pl-6 border-gray-100 cursor-pointer group">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-gray-700 group-hover:text-primary-blue transition-colors">Admin Utama</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Super Admin</p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-500 border border-gray-100 shadow-sm relative">
                        <img
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
            </div>
        </header>
    );
}
