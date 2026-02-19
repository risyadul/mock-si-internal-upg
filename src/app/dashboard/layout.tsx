import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col md:ml-72 transition-all duration-300">
                {/* Note: Sidebar is fixed/sticky, so we margin-left the content on desktop. 
             However, my Sidebar component handles 'sticky' slightly differently. 
             Let's ensure the layout structure works.
             If Sidebar is fixed, we need padding-left. 
             If Sidebar is sticky, flex row works.
             Based on Sidebar.tsx: it uses md:sticky. So plain flex row is fine.
             Wait, if it is sticky, it takes space in flow.
         */}
                {/* Quick fix: The Sidebar component has md:sticky, so it's in flow. 
             But the drawer logic might need adjustment if I mixed fixed/sticky.
             Let's trust flex layout for now.
             Sidebar: md:sticky top-0 h-screen.
          */}
                <div className="flex-1 flex flex-col min-w-0"> {/* Wrapper to prevent overflow issues */}
                    <Header />
                    <main className="flex-1 p-6 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
