"use client";

import { useState } from "react";
import {
    FileText,
    Search,
    Filter,
    Download,
    Eye,
    MoreVertical,
    Plus
} from "lucide-react";

// Mock Data
const initialDocuments = [
    { id: 1, code: "SM-2024-001", title: "Undangan Rapat Koordinasi LLDIKTI", date: "2024-02-14", category: "Surat Masuk", status: "Selesai", sender: "LLDIKTI Wilayah IV" },
    { id: 2, code: "SK-2024-042", title: "Surat Tugas Dosen Pembimbing Lapangan", date: "2024-02-12", category: "Surat Keluar", status: "Dikirim", sender: "Dekan FEB" },
    { id: 3, code: "SOP-2024-005", title: "Prosedur Pengajuan Cuti Akademik", date: "2024-01-20", category: "SOP", status: "Aktif", sender: "BAAK" },
    { id: 4, code: "SM-2024-003", title: "Pemberitahuan Akreditasi Prodi Hukum", date: "2024-02-10", category: "Surat Masuk", status: "Diproses", sender: "BAN-PT" },
    { id: 5, code: "SK-2024-045", title: "Balasan Permohonan Magang Mahasiswa", date: "2024-02-15", category: "Surat Keluar", status: "Draft", sender: "Prodi TI" },
];

export default function ArsipPage() {
    const [activeTab, setActiveTab] = useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDocs = initialDocuments.filter((doc) => {
        const matchesTab = activeTab === "Semua"
            ? true
            : activeTab === "SOP"
                ? doc.category === "SOP"
                : doc.category === activeTab;

        const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.sender.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesTab && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Manajemen Arsip</h2>
                    <p className="text-gray-500 text-sm">Kelola surat masuk, surat keluar, dan dokumen SOP kampus.</p>
                </div>
                <button className="bg-primary-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-lg shadow-blue-500/30">
                    <Plus size={18} />
                    <span>Tambah Dokumen</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex bg-gray-100 p-1 rounded-lg w-full md:w-auto overflow-x-auto">
                    {["Semua", "Surat Masuk", "Surat Keluar", "SOP"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab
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
                        placeholder="Cari arsip..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all font-sm"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">Kode Arsip</th>
                                <th className="px-6 py-4">Perihal / Judul</th>
                                <th className="px-6 py-4">Kategori</th>
                                <th className="px-6 py-4">Pengirim/Tujuan</th>
                                <th className="px-6 py-4">Tanggal</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredDocs.length > 0 ? (
                                filteredDocs.map((doc) => (
                                    <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-primary-blue">{doc.code}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{doc.title}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-md text-xs font-semibold
                        ${doc.category === 'Surat Masuk' ? 'bg-blue-50 text-blue-600' :
                                                    doc.category === 'Surat Keluar' ? 'bg-orange-50 text-orange-600' : 'bg-purple-50 text-purple-600'}
                      `}>
                                                {doc.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{doc.sender}</td>
                                        <td className="px-6 py-4 text-gray-500">{doc.date}</td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={doc.status} />
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 text-gray-400 hover:text-primary-blue hover:bg-blue-50 rounded-lg transition-colors" title="Lihat">
                                                    <Eye size={18} />
                                                </button>
                                                <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Download">
                                                    <Download size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                                        Tidak ada dokumen yang ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <p>Menampilkan {filteredDocs.length} dari {initialDocuments.length} dokumen</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50">Prev</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles = {
        "Selesai": "bg-green-100 text-green-700 border-green-200",
        "Aktif": "bg-green-100 text-green-700 border-green-200",
        "Dikirim": "bg-blue-100 text-blue-700 border-blue-200",
        "Diproses": "bg-yellow-100 text-yellow-700 border-yellow-200",
        "Draft": "bg-gray-100 text-gray-700 border-gray-200",
    };

    const className = styles[status as keyof typeof styles] || styles["Draft"];

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${className}`}>
            {status}
        </span>
    );
}
