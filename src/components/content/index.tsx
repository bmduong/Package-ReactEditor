import React, { FocusEventHandler, memo, useCallback } from 'react';
import { EditorContent as TiptapContent } from '@tiptap/react';
import { Fancybox } from '@fancyapps/ui';
import { useEditorData } from '../../hooks';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

const EditorContent = memo(
  ({
    onFocus,
    onBlur,
  }: {
    onFocus?: FocusEventHandler<HTMLDivElement>;
    onBlur?: FocusEventHandler<HTMLDivElement>;
  }) => {
    const { editor, configRef } = useEditorData();

    const handleClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        const trigger = configRef.current.trigger;
        if (trigger && !trigger(e)) {
          return;
        }

        const target = e.target;
        if (!(target instanceof Element)) {
          return;
        }

        const img = target.closest('img');
        if (!img || !e.currentTarget.contains(img)) {
          return;
        }

        const anchor = img.closest('a');
        if (
          (anchor && e.currentTarget.contains(anchor)) ||
          img.closest('.editor-image-loading')
        ) {
          return;
        }

        const src = img.currentSrc || img.getAttribute('src') || img.src;
        if (!src) {
          return;
        }

        e.preventDefault();
        e.stopPropagation();

        Fancybox.show(
          [
            {
              src,
              type: 'image',
            },
          ],
          {
            on: {
              close: () => {
                if (document.activeElement instanceof HTMLElement) {
                  document.activeElement.blur();
                }
              },
            },
          },
        );
      },
      [configRef],
    );

    return (
      <TiptapContent
        editor={editor}
        className="editor-content"
        onClick={handleClick}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );
  },
);

EditorContent.displayName = 'EditorContent';

export default EditorContent;
