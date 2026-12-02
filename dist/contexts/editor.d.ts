import React, { RefObject, ReactNode } from 'react';
import { Editor } from '@tiptap/react';
import { ResolvedEditorConfig } from '../types';
export type EditorContextData = {
    editor: Editor;
    configRef: RefObject<ResolvedEditorConfig>;
};
export declare const EditorContext: React.Context<EditorContextData | null>;
export declare const EditorProvider: ({ children, store, }: {
    children: ReactNode;
    store: EditorContextData;
}) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=editor.d.ts.map