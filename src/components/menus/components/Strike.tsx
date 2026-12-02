import React, { memo } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';

export const Strike = memo(() => {
  const { editor } = useEditorData();
  const isActive = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => currentEditor.isActive('strike'),
  });

  return (
    <a
      title="Strike"
      className={isActive ? 'active' : ''}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => editor.chain().focus().toggleStrike().run()}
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
        <path d="M16 4H9a3 3 0 0 0-2.83 4" />
        <path d="M14 12a4 4 0 0 1 0 8H6" />
        <line x1="4" x2="20" y1="12" y2="12" />
      </svg>
    </a>
  );
});

Strike.displayName = 'StrikeMenuItem';
