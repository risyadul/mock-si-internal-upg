import {
    Users,
    FileText,
    Building2,
    TrendingUp,
    AlertCircle
} from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                <p className="text-sm text-gray-500">Update Terakhir: {new Date().toLocaleDateString('id-ID')}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Pegawai"
                    value="142"
                    subtitle="12 Dosen Baru"
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Dokumen Arsip"
                    value="1,284"
                    subtitle="+43 bulan ini"
                    icon={FileText}
                    color="bg-orange-500"
                />
                <StatCard
                    title="Aset Kampus"
                    value="356"
                    subtitle="5 butuh perbaikan"
                    icon={Building2}
                    color="bg-emerald-500"
                />
                <StatCard
                    title="Pemasukan (Bulan Ini)"
                    value="Rp 450jt"
                    subtitle="+12% dari target"
                    icon={TrendingUp}
                    color="bg-purple-500"
                />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-4 text-gray-800">Aktivitas Terbaru</h3>
                    <div className="space-y-4">
                        <ActivityItem
                            title="Surat Masuk: Kemendikbud"
                            desc="Undangan Rapat Koordinasi Wilayah"
                            time="20 Menit yang lalu"
                            type="mail"
                        />
                        <ActivityItem
                            title="Pengajuan Cuti: Budi Santoso"
                            desc="Menunggu persetujuan Ka. Prodi"
                            time="1 Jam yang lalu"
                            type="user"
                        />
                        <ActivityItem
                            title="Laporan Maintenance AC Gedung B"
                            desc="Selesai diperbaiki oleh Teknisi"
                            time="3 Jam yang lalu"
                            type="maintenance"
                        />
                    </div>
                </div>

                {/* Quick Actions / Alerts */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-4 text-gray-800">Peringatan Sistem</h3>
                    <div className="space-y-3">
                        <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex gap-3 text-sm text-red-700">
                            <AlertCircle size={20} className="shrink-0" />
                            <p>Deadline Laporan BKD Dosen tinggal <strong>2 hari lagi</strong>.</p>
                        </div>
                        <div className="p-3 bg-yellow-50 border border-yellow-100 rounded-lg flex gap-3 text-sm text-yellow-700">
                            <AlertCircle size={20} className="shrink-0" />
                            <p>3 Aset proyektor di Gedung C dilaporkan rusak.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Simple Components for content
function StatCard({ title, value, subtitle, icon: Icon, color }: any) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-800 mb-1">{value}</h3>
                <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                    {subtitle}
                </p>
            </div>
            <div className={`p-3 rounded-lg ${color} text-white shadow-lg shadow-blue-500/20`}>
                <Icon size={24} />
            </div>
        </div>
    );
}

function ActivityItem({ title, desc, time, type }: any) {
    return (
        <div className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
            <div className={`w-2 h-2 mt-2 rounded-full ${type === 'mail' ? 'bg-blue-500' : type === 'user' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
            <div>
                <h4 className="font-semibold text-gray-800 text-sm">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
                <span className="text-xs text-gray-400 mt-1 block">{time}</span>
            </div>
        </div>
    )
}
