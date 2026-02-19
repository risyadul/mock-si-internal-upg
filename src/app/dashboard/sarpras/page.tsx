"use client";

import { useState } from "react";
import {
    Building2,
    Search,
    Filter,
    Plus,
    Wrench,
    AlertTriangle,
    CheckCircle,
    MoreVertical
} from "lucide-react";

// Mock Data
const assets = [
    { id: 1, code: "AST-2023-001", name: "Proyektor Epson EB-X400", location: "R.401 Gedung A", condition: "Baik", purchaseDate: "2023-01-15", lastMaintenance: "2024-01-10" },
    { id: 2, code: "AST-2022-045", name: "AC Daikin 2PK", location: "Lab Komputer 1", condition: "Perbaikan", purchaseDate: "2022-05-20", lastMaintenance: "2024-02-01" },
    { id: 3, code: "AST-2021-112", name: "Kursi Kuliah Chitose", location: "Aula Utama", condition: "Rusak", purchaseDate: "2021-08-10", lastMaintenance: "2023-12-05" },
    { id: 4, code: "AST-2023-033", name: "Laptop Lenovo ThinkPad", location: "R. Dosen", condition: "Baik", purchaseDate: "2023-03-12", lastMaintenance: "2024-01-20" },
    { id: 5, code: "AST-2022-088", name: "Meja Rapat Kayu Jati", location: "R. Rapat Rektorat", condition: "Baik", purchaseDate: "2022-11-05", lastMaintenance: "2023-11-05" },
];

export default function SarprasPage() {
    const [activeTab, setActiveTab] = useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredAssets = assets.filter((asset) => {
        const matchesTab = activeTab === "Semua" ? true : asset.condition === activeTab;
        const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            asset.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
            asset.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Manajemen Sarpras</h2>
                    <p className="text-gray-500 text-sm">Inventaris aset dan jadwal pemeliharaan fasilitas kampus.</p>
                </div>
                <button className="bg-primary-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-lg shadow-blue-500/30">
                    <Plus size={18} />
                    <span>Tambah Aset</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {["Semua", "Baik", "Perbaikan", "Rusak"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab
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
                        placeholder="Cari aset..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all text-sm"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Kode Aset</th>
                                <th className="px-6 py-4">Nama Barang</th>
                                <th className="px-6 py-4">Lokasi</th>
                                <th className="px-6 py-4">Kondisi</th>
                                <th className="px-6 py-4">Tgl Pembelian</th>
                                <th className="px-6 py-4">Maintenance Terakhir</th>
                                <th className="px-6 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredAssets.length > 0 ? (
                                filteredAssets.map((asset) => (
                                    <tr key={asset.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-500">{asset.code}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{asset.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{asset.location}</td>
                                        <td className="px-6 py-4">
                                            <ConditionBadge condition={asset.condition} />
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">{asset.purchaseDate}</td>
                                        <td className="px-6 py-4 text-gray-500 flex items-center gap-2">
                                            <Wrench size={14} className="text-gray-400" />
                                            {asset.lastMaintenance}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <MoreVertical size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                                        Tidak ada aset yang ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function ConditionBadge({ condition }: { condition: string }) {
    if (condition === "Baik") {
        return (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200 w-fit">
                <CheckCircle size={12} /> Baik
            </span>
        )
    } else if (condition === "Perbaikan") {
        return (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200 w-fit">
                <Wrench size={12} /> Perbaikan
            </span>
        )
    } else {
        return (
            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-200 w-fit">
                <AlertTriangle size={12} /> Rusak
            </span>
        )
    }
}
