// components/layout/CodeEditor.jsx
"use client";
import { CodeEditorProps } from "@/types/CodeEditor";
import Editor from "@monaco-editor/react";

export default function CodeEditor({ value, language, onChange }: CodeEditorProps) {
    return (
        <Editor
            height="100%"
            theme="vs-dark"
            language={language}
            value={value}
            onChange={(newValue) => onChange(newValue ?? "")}
            options={{
                fontSize: 14,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                fontFamily: "'Fira Code', monospace",
            }}
        />
    );
}