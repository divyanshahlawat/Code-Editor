// app/page.js
import TreeNode from "@/components/SidebarExplorer/TreeNode";
import CodeEditor from "@/components/Workspace/CodeEditor";
import { fileTree } from "@/lib/SidebarTree";

export default function HomePage() {
  return (
    <div>
      <CodeEditor />
    </div>
  );
}