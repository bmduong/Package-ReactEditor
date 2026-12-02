import React, { createContext, RefObject, ReactNode } from 'react';
import { Editor } from '@tiptap/react';
import { ResolvedEditorConfig } from '../types';

export type EditorContextData = {
  editor: Editor;
  configRef: RefObject<ResolvedEditorConfig>;
};

export const EditorContext = createContext<EditorContextData | null>(null);

export const EditorProvider = ({
  children,
  store,
}: {
  children: ReactNode;
  store: EditorContextData;
}) => {
  return (
    <EditorContext.Provider value={store}>{children}</EditorContext.Provider>
  );
};
