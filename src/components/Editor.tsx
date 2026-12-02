import { memo, useEffect, useMemo, useRef } from 'react';
import {
  Editor as TiptapEditor,
  mergeAttributes,
  ReactRenderer,
  useEditor,
} from '@tiptap/react';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import Strike from '@tiptap/extension-strike';
import Link from '@tiptap/extension-link';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import BulletList from '@tiptap/extension-bullet-list';
import ListItem from '@tiptap/extension-list-item';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import OrderedList from '@tiptap/extension-ordered-list';
import Blockquote from '@tiptap/extension-blockquote';
import CodeBlock from '@tiptap/extension-code-block';
import Heading from '@tiptap/extension-heading';
import TextAlign from '@tiptap/extension-text-align';
import Image from '@tiptap/extension-image';
import Mention from '@tiptap/extension-mention';
import { SuggestionKeyDownProps, SuggestionProps } from '@tiptap/suggestion';
import tippy, { Instance as TippyInstance } from 'tippy.js';

import {
  EditorProps,
  MenuItems,
  ResolvedEditorConfig,
  SuggestionItem,
} from '../types';
import { EditorProvider } from '../contexts/editor';
import {
  extractDataUrlImagesFromHtml,
  extractImageFiles,
  hasNonImageHtmlContent,
  insertImageFiles,
} from '../utils/image';
import { extractNonImageFiles, insertUploadedFiles } from '../utils/file';
import { MentionList, MentionListRef } from './MentionList';
import { UploadPlaceholder } from '../extensions/uploadPlaceholder';
import EditorMenu from './menus';
import EditorContent from './content';

const DEFAULT_PLACEHOLDER = 'Enter content...';
const DEFAULT_MENUBAR: MenuItems = [
  'bold',
  'italic',
  'underline',
  'strike',
  'bullet-list',
  'ordered-list',
  'text-align',
];
const HEADING_ITEMS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

export const Editor = memo(
  ({ config, value, onChange, onFocus, onBlur }: EditorProps) => {
    const mergedConfig: ResolvedEditorConfig = {
      ...config,
      placeholder: config?.placeholder ?? DEFAULT_PLACEHOLDER,
      menubar: config?.menubar ?? DEFAULT_MENUBAR,
    };

    const isReadOnly = mergedConfig.readOnly === true;
    const menubarKey = mergedConfig.menubar.join(',');

    // Keep latest config & callbacks in refs so TipTap handlers never capture stale closures
    // and consumers passing inline config/onChange objects do not trigger editor churn.
    const configRef = useRef<ResolvedEditorConfig>(mergedConfig);
    configRef.current = mergedConfig;

    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    const editorRef = useRef<TiptapEditor | null>(null);
    const lastEmittedHtmlRef = useRef<string | null>(null);

    const stableMenubar = useMemo(
      () => mergedConfig.menubar,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [menubarKey],
    );

    const extensions = useMemo(() => {
      const menubarSet = new Set(stableMenubar);
      const list: any[] = [
        Document,
        Paragraph,
        Text,
        Placeholder.configure({
          placeholder: mergedConfig.placeholder,
        }),
      ];

      if (menubarSet.has('bold')) {
        list.push(Bold);
      }

      if (menubarSet.has('italic')) {
        list.push(Italic);
      }

      if (menubarSet.has('underline')) {
        list.push(Underline);
      }

      if (menubarSet.has('strike')) {
        list.push(Strike);
      }

      if (menubarSet.has('link')) {
        list.push(
          Link.configure({
            autolink: true,
            defaultProtocol: 'https',
            protocols: ['http', 'https'],
          }),
        );
      }

      if (menubarSet.has('image')) {
        list.push(
          Image.configure({
            inline: true,
            allowBase64: true,
          }),
        );
      }

      if (menubarSet.has('image') || menubarSet.has('file')) {
        list.push(UploadPlaceholder);
      }

      if (menubarSet.has('mention')) {
        list.push(
          Mention.configure({
            renderHTML({ node, options }) {
              return [
                'span',
                mergeAttributes(
                  {
                    class: 'mention',
                  },
                  options.HTMLAttributes,
                ),
                `${options.suggestion.char || '@'}${node.attrs.label}`,
              ];
            },
            suggestion: {
              char: '@',
              items: ({ query }: { query: string }) => {
                return configRef.current.getSuggestion
                  ? configRef.current.getSuggestion(query)
                  : [];
              },
              render() {
                let component: ReactRenderer<
                  MentionListRef,
                  SuggestionProps<SuggestionItem>
                > | null = null;
                let popup: TippyInstance[] | null = null;

                return {
                  onStart(props: SuggestionProps<SuggestionItem>) {
                    component = new ReactRenderer(MentionList, {
                      props,
                      editor: props.editor,
                    });

                    if (!props.clientRect) {
                      return;
                    }

                    popup = tippy('body', {
                      getReferenceClientRect: props.clientRect as () => DOMRect,
                      appendTo: () => document.body,
                      content: component.element,
                      showOnCreate: true,
                      interactive: true,
                      trigger: 'manual',
                      placement: 'bottom-start',
                    });
                  },
                  onUpdate(props: SuggestionProps<SuggestionItem>) {
                    component?.updateProps(props);

                    if (!props.clientRect) {
                      return;
                    }

                    popup?.[0]?.setProps({
                      getReferenceClientRect: props.clientRect as () => DOMRect,
                    });
                  },
                  onKeyDown(props: SuggestionKeyDownProps) {
                    if (props.event.key === 'Escape') {
                      popup?.[0]?.hide();
                      return true;
                    }

                    return component?.ref?.onKeyDown(props) ?? false;
                  },
                  onExit() {
                    popup?.[0]?.destroy();
                    popup = null;
                    component?.destroy();
                    component = null;
                  },
                };
              },
            },
          }),
        );
      }

      if (menubarSet.has('blockquote')) {
        list.push(Blockquote);
      }

      if (menubarSet.has('bullet-list') || menubarSet.has('ordered-list')) {
        list.push(ListItem);
      }

      if (menubarSet.has('bullet-list')) {
        list.push(BulletList);
      }

      if (menubarSet.has('ordered-list')) {
        list.push(OrderedList);
      }

      if (menubarSet.has('code-block')) {
        list.push(CodeBlock);
      }

      if (HEADING_ITEMS.some((item) => menubarSet.has(item as any))) {
        list.push(Heading);
      }

      if (menubarSet.has('text-align')) {
        list.push(
          TextAlign.configure({
            types: ['heading', 'paragraph'],
          }),
        );
      }

      return list;
    }, [stableMenubar, mergedConfig.placeholder]);

    const editor = useEditor({
      extensions,
      content: value ?? '',
      editable: !isReadOnly,
      shouldRerenderOnTransaction: false,
      editorProps: {
        handlePaste: (_view, event) => {
          const currentEditor = editorRef.current;
          if (
            !currentEditor ||
            !currentEditor.isEditable ||
            !currentEditor.schema.nodes.image
          ) {
            return false;
          }

          const clipboardData = event.clipboardData;
          if (!clipboardData) {
            return false;
          }

          const html = clipboardData.getData('text/html');
          const imageFiles = extractImageFiles(clipboardData);

          if (imageFiles.length > 0) {
            // Preserve rich text/table paste from apps like Word/Excel that also
            // attach a bitmap image/png preview alongside text/html.
            if (html && hasNonImageHtmlContent(html)) {
              return false;
            }

            event.preventDefault();
            void insertImageFiles(
              currentEditor,
              imageFiles,
              configRef.current.uploadImage,
              { renameFiles: true },
            );
            return true;
          }

          // Handle HTML snippets containing only inline base64 images when uploadImage is configured.
          if (html && configRef.current.uploadImage) {
            const dataUrlFiles = extractDataUrlImagesFromHtml(html);
            if (dataUrlFiles.length > 0) {
              event.preventDefault();
              void insertImageFiles(
                currentEditor,
                dataUrlFiles,
                configRef.current.uploadImage,
                { renameFiles: true },
              );
              return true;
            }
          }

          return false;
        },
        handleDrop: (view, event, _slice, moved) => {
          if (moved) {
            return false;
          }

          const currentEditor = editorRef.current;
          if (!currentEditor || !currentEditor.isEditable) {
            return false;
          }

          const imageFiles = currentEditor.schema.nodes.image
            ? extractImageFiles(event.dataTransfer)
            : [];

          if (imageFiles.length > 0) {
            event.preventDefault();
            const coords = view.posAtCoords({
              left: event.clientX,
              top: event.clientY,
            });

            void insertImageFiles(
              currentEditor,
              imageFiles,
              configRef.current.uploadImage,
              {
                insertPos: coords?.pos,
                renameFiles: false,
              },
            );
            return true;
          }

          if (
            configRef.current.menubar.includes('file') &&
            configRef.current.uploadFile
          ) {
            const otherFiles = extractNonImageFiles(event.dataTransfer);
            if (otherFiles.length > 0) {
              event.preventDefault();
              const coords = view.posAtCoords({
                left: event.clientX,
                top: event.clientY,
              });

              void insertUploadedFiles(
                currentEditor,
                otherFiles,
                configRef.current.uploadFile,
                { insertPos: coords?.pos },
              );
              return true;
            }
          }

          return false;
        },
      },
      onUpdate: ({ editor: currentEditor }) => {
        if (!onChangeRef.current) {
          lastEmittedHtmlRef.current = null;
          return;
        }

        const html = currentEditor.getHTML();
        lastEmittedHtmlRef.current = html;
        onChangeRef.current(html);
      },
    });

    editorRef.current = editor;

    useEffect(() => {
      if (editor && editor.isEditable === isReadOnly) {
        editor.setEditable(!isReadOnly, false);
      }
    }, [editor, isReadOnly]);

    useEffect(() => {
      if (!editor || value === undefined) {
        return;
      }

      if (value === lastEmittedHtmlRef.current) {
        return;
      }

      if (value === '' && editor.isEmpty) {
        lastEmittedHtmlRef.current = '';
        return;
      }

      const currentHtml = editor.getHTML();
      if (value !== currentHtml) {
        editor.commands.setContent(value, false);
        lastEmittedHtmlRef.current = editor.getHTML();
      } else {
        lastEmittedHtmlRef.current = currentHtml;
      }
    }, [editor, value]);

    const store = useMemo(
      () => (editor ? { editor, configRef } : null),
      [editor],
    );

    if (!editor || !store) {
      return null;
    }

    return (
      <EditorProvider store={store}>
        <div
          className={
            mergedConfig.className
              ? `editor ${mergedConfig.className}`
              : 'editor'
          }
        >
          <EditorContent onFocus={onFocus} onBlur={onBlur} />

          {!isReadOnly && <EditorMenu items={stableMenubar} />}
        </div>
      </EditorProvider>
    );
  },
);

Editor.displayName = 'Editor';
