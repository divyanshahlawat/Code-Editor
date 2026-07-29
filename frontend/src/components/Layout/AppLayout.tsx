import Navbar from "@/components/Layout/Navbar";
import Sidebar from "@/components/Layout/Sidebar";
import ExplorerSidebar from "./ExplorerSidebar";
import ExplorerNavbar from "./ExplorerNavbar";

export function AppLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col">
            <Navbar />
            <div className=" flex flex-1">
                <Sidebar />

                <div className="bg-green-600 w-20 h-screen"><ExplorerSidebar /></div>
                <div className="flex flex-col flex-1">
                    <div className="bg-blue w-full  "><ExplorerNavbar /></div>
                    <div className="">{children}</div>
                </div>

            </div>

        </div>
    )
}