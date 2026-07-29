import { OnChange } from "@monaco-editor/react";

export interface CodeEditorProps {
    value: "string",
    language: "string",
    onChange: OnChange
}