import { VscFiles, VscSearch, VscSourceControl, VscPlay, VscExtensions } from "react-icons/vsc";
import { FaRobot } from "react-icons/fa6";

export default function Sidebar() {
    return (
        <div className="flex">
            <div className="bg-[#18181a] w-16 h-screen flex flex-col items-center py-4 space-y-8 text-gray-500">
                {/* Explorer - Active State */}
                <div className="text-purple-300 border-l-2 border-purple-300 pl-[18px] pr-5 w-full cursor-pointer flex justify-center">
                    <VscFiles size={28} />
                </div>
                
                {/* Search */}
                <div className="hover:text-gray-300 cursor-pointer transition-colors w-full flex justify-center">
                    <VscSearch size={28} />
                </div>
                
                {/* Source Control with Badge */}
                <div className="relative hover:text-gray-300 cursor-pointer transition-colors w-full flex justify-center">
                    <div className="relative">
                        <VscSourceControl size={28} />
                        <span className="absolute -top-1 -right-2 bg-purple-500 text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                            2
                        </span>
                    </div>
                </div>
                
                {/* Run / Debug */}
                <div className="hover:text-gray-300 cursor-pointer transition-colors w-full flex justify-center">
                    <VscPlay size={28} />
                </div>
                
                {/* Extensions */}
                <div className="hover:text-gray-300 cursor-pointer transition-colors w-full flex justify-center">
                    <VscExtensions size={28} />
                </div>
                
                {/* AI / Bot */}
                <div className="text-emerald-500 hover:text-emerald-400 cursor-pointer transition-colors w-full flex justify-center mt-4">
                    <FaRobot size={26} />
                </div>
            </div>
        </div>
    )
}