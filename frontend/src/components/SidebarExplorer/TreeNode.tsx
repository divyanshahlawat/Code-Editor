// components/ui/TreeNode.jsx
import { ExplorerNodeProps } from "@/types/SidebarExplorer";
import { useState } from "react";
export default function TreeNode({ node, depth }: ExplorerNodeProps) {
  const [selectedNode, setSelectedNode] = useState(node)
  const isFolder = node.type === "folder"
  const [isOpen, setIsOpened] = useState(false)
  const handleClick = () => {

    isFolder && setIsOpened((prev) => !prev)
  }
  return (<div>
    <div style={{ paddingLeft: `${16 * depth}px` }} onClick={handleClick}>{node.name}</div>
    {isOpen && isFolder && node.children.map((child) => (
      <TreeNode key={child.name} node={child} depth={depth + 1} />
    ))}
  </div>
  );
}