import { FolderNode } from "@/types/SidebarExplorer";

// lib/fileTreeData.js
export const fileTree:FolderNode = {
  name: "zencode-indigo-ui",
  type: "folder",
  children: [
    { name: ".github", type: "folder", children: [] },
    {
      name: "src",
      type: "folder",
      children: [
        {
          name: "components",
          type: "folder",
          children: [
            { name: "Editor.tsx", type: "file" },
            { name: "Sidebar.tsx", type: "file" },
          ],
        },
        { name: "App.tsx", type: "file" },
      ],
    },
    { name: "package.json", type: "file" },
  ],
};