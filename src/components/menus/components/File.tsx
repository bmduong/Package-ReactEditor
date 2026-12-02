import React, { memo, useCallback, useRef } from 'react';
import { useEditorState } from '@tiptap/react';
import { useEditorData } from '../../../hooks';
import { getUploadingCount } from '../../../extensions/uploadPlaceholder';
import { insertUploadedFiles } from '../../../utils/file';

export const File = memo(() => {
  const { editor, configRef } = useEditorData();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isUploading = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) =>
      getUploadingCount(currentEditor.state, 'file') > 0,
  });

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length) {
        return;
      }

      const selectedFiles = Array.from(files);
      e.target.value = '';

      void insertUploadedFiles(
        editor,
        selectedFiles,
        configRef.current.uploadFile,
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
        accept=".doc,.docx,.xls,.xlsx,.ppt,.pptx,.pdf,.txt"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <a
        title={isUploading ? 'Uploading file...' : 'Add File'}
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
            <path d="M13.234 20.252 21 12.3" />
            <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
          </svg>
        )}
      </a>
    </>
  );
});

File.displayName = 'FileMenuItem';
