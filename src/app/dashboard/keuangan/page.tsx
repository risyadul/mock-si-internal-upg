"use client";

import { useState } from "react";
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    Download,
    Filter,
    Calendar,
    MoreHorizontal
} from "lucide-react";

// Mock Data
const transactions = [
    { id: 1, date: "2024-02-18", desc: "Pembayaran UKT Mahasiswa (Batch 1)", category: "Pemasukan", amount: 150000000, status: "Berhasil", type: "income" },
    { id: 2, date: "2024-02-17", desc: "Belanja ATK Kantor Rektorat", category: "Operasional", amount: -2500000, status: "Selesai", type: "expense" },
    { id: 3, date: "2024-02-16", desc: "Honor Dosen Tamu (Kuliah Umum)", category: "Honorarium", amount: -5000000, status: "Selesai", type: "expense" },
    { id: 4, date: "2024-02-15", desc: "Dana Hibah Penelitian DIKTI", category: "Hibah", amount: 75000000, status: "Masuk", type: "income" },
    { id: 5, date: "2024-02-14", desc: "Tagihan Listrik & Internet (Januari)", category: "Utilitas", amount: -12000000, status: "Selesai", type: "expense" },
];

export default function KeuanganPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Laporan Keuangan</h2>
                    <p className="text-gray-500 text-sm">Rekapitulasi pemasukan dan pengeluaran operasional kampus.</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
                        <Calendar size={18} />
                        <span>Februari 2024</span>
                    </button>
                    <button className="bg-primary-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-lg shadow-blue-500/30">
                        <Download size={18} />
                        <span>Export Laporan</span>
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-gray-500 text-sm font-medium mb-1">Total Pemasukan</p>
                        <h3 className="text-3xl font-bold text-gray-800">Rp 225.000.000</h3>
                        <div className="flex items-center gap-1 text-green-600 text-sm mt-2 font-medium">
                            <TrendingUp size={16} />
                            <span>+15% dari bulan lalu</span>
                        </div>
                    </div>
                    <div className="absolute top-4 right-4 p-3 bg-green-50 text-green-600 rounded-lg">
                        <DollarSign size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-gray-500 text-sm font-medium mb-1">Total Pengeluaran</p>
                        <h3 className="text-3xl font-bold text-gray-800">Rp 19.500.000</h3>
                        <div className="flex items-center gap-1 text-red-500 text-sm mt-2 font-medium">
                            <TrendingDown size={16} />
                            <span>-5% (Lebih hemat)</span>
                        </div>
                    </div>
                    <div className="absolute top-4 right-4 p-3 bg-red-50 text-red-500 rounded-lg">
                        <TrendingDown size={24} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-primary-blue to-blue-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-blue-100 text-sm font-medium mb-1">Saldo Akhir</p>
                        <h3 className="text-3xl font-bold">Rp 205.500.000</h3>
                        <p className="text-blue-200 text-xs mt-2">*Update terakhir: Hari ini, 14:00 WIB</p>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                </div>
            </div>

            {/* Transaction Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Riwayat Transaksi</h3>
                    <button className="text-gray-400 hover:text-gray-600">
                        <Filter size={18} />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium">
                            <tr>
                                <th className="px-6 py-4">Tanggal</th>
                                <th className="px-6 py-4">Keterangan</th>
                                <th className="px-6 py-4">Kategori</th>
                                <th className="px-6 py-4">Jumlah</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {transactions.map((trx) => (
                                <tr key={trx.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 text-gray-500">{trx.date}</td>
                                    <td className="px-6 py-4 font-medium text-gray-800">{trx.desc}</td>
                                    <td className="px-6 py-4 text-gray-600 bg-gray-50/50 w-fit rounded-lg m-2 inline-block px-2 py-1 text-xs">
                                        {trx.category}
                                    </td>
                                    <td className={`px-6 py-4 font-bold ${trx.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                                        {trx.type === 'income' ? '+' : ''} Rp {Math.abs(trx.amount).toLocaleString('id-ID')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                                            {trx.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-400 hover:text-gray-600">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
