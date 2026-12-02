import React, { memo } from 'react';
import { useEditorData } from '../../../hooks';

export const Mention = memo(() => {
  const { editor } = useEditorData();

  return (
    <a
      title="Mention"
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => editor.chain().focus().insertContent(' @').run()}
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
        <circle cx="12" cy="12" r="4" />
        <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
      </svg>
    </a>
  );
});

Mention.displayName = 'MentionMenuItem';
