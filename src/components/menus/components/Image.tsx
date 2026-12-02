import React, { memo, useCallback, useRef } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';
import { getUploadingCount } from '../../../extensions/uploadPlaceholder';
import { insertImageFiles } from '../../../utils/image';

export const Image = memo(() => {
  const { editor, configRef } = useEditorData();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isUploading = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      getUploadingCount(currentEditor.state, 'image') > 0,
  });

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length) {
        return;
      }

      const selectedFiles = Array.from(files);
      e.target.value = '';

      void insertImageFiles(
        editor,
        selectedFiles,
        configRef.current.uploadImage,
        { renameFiles: false },
      );
    },
    [editor, configRef],
  );

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,.jpg,.jpeg,.png,.gif,.webp"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <a
        title={isUploading ? 'Uploading image...' : 'Add Image'}
        className={isUploading ? 'loading' : ''}
        aria-busy={isUploading}
        onMouseDown={(e) => e.preventDefault()}
        onClick={handleClick}
      >
        {isUploading ? (
          <svg
            className="editor-icon-spin"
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
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        ) : (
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
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        )}
      </a>
    </>
  );
});

Image.displayName = 'ImageMenuItem';
