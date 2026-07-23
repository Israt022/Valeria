import Sideber from "@/component/Sideber";


export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen ">
            <div className="flex">
                {/* Sidebar */}
                {/* <Sideber></Sideber> */}
                <aside className="hidden lg:block w-65 h-screen sticky top-0 border-r  shadow-sm">
                    {/* <Sidebar /> */}
                    <Sideber></Sideber>
                </aside>

                {/* Mobile Sidebar */}
                <div className="lg:hidden">
                    {/* <Sidebar /> */}
                    <Sideber></Sideber>
                </div>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    <div className="p-4 sm:p-6 lg:p-8">
                        <div className="min-h-[calc(100vh-4rem)] rounded-2xl  p-6">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}