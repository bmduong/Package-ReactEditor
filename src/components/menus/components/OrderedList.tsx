import React, { memo } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';

export const OrderedList = memo(() => {
  const { editor } = useEditorData();
  const isActive = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      currentEditor.isActive('orderedList'),
  });

  return (
    <a
      title="Ordered List"
      className={isActive ? 'active' : ''}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => editor.chain().focus().toggleOrderedList().run()}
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
        <path d="M10 12h11" />
        <path d="M10 18h11" />
        <path d="M10 6h11" />
        <path d="M4 10h2" />
        <path d="M4 6h1v4" />
        <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
      </svg>
    </a>
  );
});

OrderedList.displayName = 'OrderedListMenuItem';
