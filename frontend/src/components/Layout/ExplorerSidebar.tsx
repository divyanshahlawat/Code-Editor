"use client"
import { BsThreeDots } from "react-icons/bs";
import { VscChevronDown } from "react-icons/vsc";
import { fileTree } from "@/lib/SidebarTree";
import TreeNode from "../SidebarExplorer/TreeNode";
import { useEffect, useState } from "react";
export default function ExplorerSidebar() {
    const [isOpen, setIsOpen] = useState(false)
    const [explorerSidebarWidth, setExplorerSidebarWidth] = useState(256)
    const [isDragable, setIsDragable] = useState(false)
    const MIN_WIDTH = 200;
    const MAX_WIDTH = 880;
    const handleIsOpen = () => {
        setIsOpen((prev) => !prev)
    }
    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragable) return;
        setExplorerSidebarWidth(Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, e.clientX)));
    }
    const handleMouseUp = () => {
        setIsDragable(false)
    }
    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove)
        window.addEventListener("mouseup", handleMouseUp)
        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            window.removeEventListener("mouseup", handleMouseUp)
        }
    }, [isDragable])

    return (
        <div className="bg-[#18181a]  h-full flex-col relative  border-r-[1.5px] border-gray-600 "
            style={{
                width: explorerSidebarWidth
            }}
            onMouseDown={() => setIsDragable(true)}
            onMouseUp={() => setIsDragable(false)}
        >
            <div className="h-full w-2 absolute cursor-col-resize right-0 top-0" />
            <div className="flex justify-between items-center w-full border-b-[1.5px] border-b-gray-600  py-3 px-4">
                <div className=" font-bold text-sm text-primary ">Explorer</div>
                <div><BsThreeDots size={22} color="#d0bcff" /></div>
            </div>
            <div className="text-[12px] font-medium uppercase text-[#E4E1ED] flex items-center" >
                <VscChevronDown size={16} onClick={handleIsOpen} />
                <span >{fileTree.name}</span>
            </div>
            <div className=" flex flex-col">
                {isOpen && fileTree.children.map((child) =>
                    <TreeNode key={child.name} node={child} depth={0} />)}
            </div>
        </div>

    )
}