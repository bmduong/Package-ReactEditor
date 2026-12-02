import React, { memo } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';

export const Blockquote = memo(() => {
  const { editor } = useEditorData();
  const isActive = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      currentEditor.isActive('blockquote'),
  });

  return (
    <a
      title="Blockquote"
      className={isActive ? 'active' : ''}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => editor.chain().focus().toggleBlockquote().run()}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      </svg>
    </a>
  );
});

Blockquote.displayName = 'BlockquoteMenuItem';
