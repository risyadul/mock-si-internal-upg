"use client";

import { useState } from "react";
import {
    Users,
    Search,
    Filter,
    Plus,
    Mail,
    Phone,
    CreditCard
} from "lucide-react";

// Mock Data
const employees = [
    { id: 1, name: "Dr. H. Romli Ardie, M.Pd", nip: "198001012005011001", role: "Rektor", type: "Dosen", email: "romli.ardie@upg.ac.id", status: "Aktif", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
    { id: 2, name: "Siti Aminah, S.E., M.Ak", nip: "198505202010122001", role: "Dekan FEB", type: "Dosen", email: "siti.aminah@upg.ac.id", status: "Aktif", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
    { id: 3, name: "Budi Santoso, S.Kom", nip: "199003152019031002", role: "Staff IT", type: "Tendik", email: "budi.it@upg.ac.id", status: "Cuti", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" },
    { id: 4, name: "Prof. Dr. Ahmad Dahlan", nip: "197512122000011005", role: "Ketua LPPM", type: "Dosen", email: "ahmad.dahlan@upg.ac.id", status: "Aktif", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
    { id: 5, name: "Rina Wati, A.Md", nip: "199507072021012003", role: "Staf Administrasi", type: "Tendik", email: "rina.baak@upg.ac.id", status: "Aktif", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" },
    { id: 6, name: "Dedi Mulyadi, S.T., M.T.", nip: "198811112015021004", role: "Kaprodi Teknik Sipil", type: "Dosen", email: "dedi.teknik@upg.ac.id", status: "Tugas Belajar", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
];

export default function SDMPage() {
    const [activeTab, setActiveTab] = useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredEmployees = employees.filter((emp) => {
        const matchesTab = activeTab === "Semua" ? true : emp.type === activeTab;
        const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            emp.nip.includes(searchQuery) ||
            emp.role.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Portal SDM</h2>
                    <p className="text-gray-500 text-sm">Data Dosen dan Tenaga Kependidikan Universitas Primagraha.</p>
                </div>
                <button className="bg-primary-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-lg shadow-blue-500/30">
                    <Plus size={18} />
                    <span>Tambah Pegawai</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {["Semua", "Dosen", "Tendik"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab
                                ? "bg-white text-primary-blue shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-72">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari nama, NIP, atau jabatan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all text-sm"
                    />
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredEmployees.map((emp) => (
                    <div key={emp.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
                        <div className="h-24 bg-gradient-to-r from-primary-blue to-blue-600 relative">
                            <div className="absolute top-4 right-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-sm`}>
                                    {emp.status}
                                </span>
                            </div>
                        </div>
                        <div className="px-6 relative">
                            <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-200 absolute -top-10 overflow-hidden">
                                <img src={emp.image} alt={emp.name} className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div className="pt-12 px-6 pb-6">
                            <h3 className="font-bold text-gray-900 mb-1">{emp.name}</h3>
                            <p className="text-xs text-primary-orange font-semibold mb-3 uppercase tracking-wide">{emp.role}</p>

                            <div className="space-y-2 mb-6">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <CreditCard size={16} className="text-gray-400" />
                                    <span>{emp.nip}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Mail size={16} className="text-gray-400" />
                                    <span className="truncate">{emp.email}</span>
                                </div>
                            </div>

                            <button className="w-full py-2 border border-primary-blue text-primary-blue rounded-lg font-medium hover:bg-blue-50 transition-colors text-sm">
                                Lihat Profil
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
