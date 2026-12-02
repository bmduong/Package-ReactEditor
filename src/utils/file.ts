import { Editor } from '@tiptap/react';
import { EditorConfig } from '../types';
import {
  findUploadPlaceholder,
  UPLOAD_PLACEHOLDER_PLUGIN_KEY,
} from '../extensions/uploadPlaceholder';
import { isImageFile } from './image';

let fileUploadCounter = 0;

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const removePlaceholder = (editor: Editor, id: string): void => {
  if (editor.isDestroyed) {
    return;
  }

  if (findUploadPlaceholder(editor.state, id) !== null) {
    const tr = editor.state.tr.setMeta(UPLOAD_PLACEHOLDER_PLUGIN_KEY, {
      remove: { id },
    });
    editor.view.dispatch(tr);
  }
};

export const extractNonImageFiles = (
  dataTransfer: DataTransfer | null,
): File[] => {
  if (!dataTransfer) {
    return [];
  }

  const files: File[] = [];

  if (dataTransfer.items && dataTransfer.items.length > 0) {
    for (let i = 0; i < dataTransfer.items.length; i++) {
      const item = dataTransfer.items[i];
      if (item.kind === 'file') {
        const file = item.getAsFile();
        if (file && !isImageFile(file)) {
          files.push(file);
        }
      }
    }
  }

  if (files.length === 0 && dataTransfer.files && dataTransfer.files.length > 0) {
    for (let i = 0; i < dataTransfer.files.length; i++) {
      const file = dataTransfer.files[i];
      if (!isImageFile(file)) {
        files.push(file);
      }
    }
  }

  return files;
};

export const insertUploadedFiles = async (
  editor: Editor,
  files: File[] | FileList,
  uploadFile?: EditorConfig['uploadFile'],
  options?: {
    insertPos?: number;
  },
): Promise<void> => {
  const fileArray = Array.from(files);
  if (fileArray.length === 0 || editor.isDestroyed || !editor.isEditable) {
    return;
  }

  if (!uploadFile) {
    console.warn('Method uploadFile does not exist');
    return;
  }

  const uploadId = `file-upload-${Date.now()}-${++fileUploadCounter}`;
  const fileNames = fileArray.map((file) => file.name || 'file');
  const hasPlaceholderPlugin = Boolean(
    editor.view && UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(editor.state),
  );

  const initialPos =
    typeof options?.insertPos === 'number'
      ? Math.min(Math.max(options.insertPos, 0), editor.state.doc.content.size)
      : editor.state.selection.to;

  if (hasPlaceholderPlugin) {
    const tr = editor.state.tr.setMeta(UPLOAD_PLACEHOLDER_PLUGIN_KEY, {
      add: {
        id: uploadId,
        kind: 'file',
        pos: initialPos,
        fileNames,
      },
    });
    editor.view.dispatch(tr);
  }

  try {
    const list = await uploadFile(fileArray);
    if (editor.isDestroyed || !editor.isEditable || !Array.isArray(list)) {
      return;
    }

    const html = list
      .filter((item) => item && (item.html || item.url))
      .map(
        (item) =>
          item.html ||
          `<a href="${escapeHtml(item.url)}" target="_blank">${escapeHtml(item.name || item.url)}</a>`,
      )
      .join(' ');

    if (!html) {
      if (hasPlaceholderPlugin) {
        removePlaceholder(editor, uploadId);
      }
      return;
    }

    const placeholderPos = hasPlaceholderPlugin
      ? findUploadPlaceholder(editor.state, uploadId)
      : null;

    const targetPos =
      placeholderPos !== null
        ? placeholderPos
        : typeof options?.insertPos === 'number'
          ? Math.min(
              Math.max(options.insertPos, 0),
              editor.state.doc.content.size,
            )
          : null;

    const shouldUpdateSelection =
      targetPos === null ||
      (editor.state.selection.from === targetPos &&
        editor.state.selection.to === targetPos);

    const chain = shouldUpdateSelection ? editor.chain().focus() : editor.chain();

    if (hasPlaceholderPlugin) {
      chain.command(({ tr }) => {
        tr.setMeta(UPLOAD_PLACEHOLDER_PLUGIN_KEY, { remove: { id: uploadId } });
        return true;
      });
    }

    if (targetPos !== null) {
      chain.insertContentAt(targetPos, html, {
        updateSelection: shouldUpdateSelection,
      });
    } else {
      chain.insertContent(html);
    }

    chain.run();
  } catch (error) {
    console.error('Failed to upload file:', error);
  } finally {
    if (hasPlaceholderPlugin) {
      removePlaceholder(editor, uploadId);
    }
  }
};
