import { VscSearch } from "react-icons/vsc";

export default function Navbar() {
    return (
        <div className="bg-surface-dim flex p-4  justify-between border-b-2 border-b-gray-600">
            <div className="flex w-[50%] justify-between">
                <div className="text-primary font-medium text-2xl">ZenCode Indigo</div>
                <div className="flex gap-6 font-medium text-gray-100 text-[18px]">
                    <div>File</div>
                    <div>Edit</div>
                    <div>Selection</div>

                    <div>View</div>

                    <div>Go</div>
                    <div>Debug</div>


                </div>
            </div>
            <div className="flex w-[40%]">
                <div className="font-medium text-gray-100 text-[18px] relative">
                    <VscSearch size={22} />
                </div>
                <div className="font-medium text-gray-100 text-[18px]">
                    more icons
                </div>
            </div>
        </div>
    )
}