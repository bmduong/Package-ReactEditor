import React, { memo } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';

export const CodeBlock = memo(() => {
  const { editor } = useEditorData();
  const isActive = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      currentEditor.isActive('codeBlock'),
  });

  return (
    <a
      title="Code Block"
      className={isActive ? 'active' : ''}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => editor.chain().focus().toggleCodeBlock().run()}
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
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    </a>
  );
});

CodeBlock.displayName = 'CodeBlockMenuItem';
