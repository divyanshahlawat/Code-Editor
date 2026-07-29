// types/explorer.ts

export type FileNode = {

  name: string;
  type: "file";
};

export type FolderNode = {

  name: string;
  type: "folder";
  children: ExplorerNode[];
};

export interface ExplorerNodeProps {
  node: ExplorerNode,
  depth: number
}
export type ExplorerNode = FileNode | FolderNode;