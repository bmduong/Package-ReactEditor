import { Editor } from '@tiptap/react';
import { EditorConfig } from '../types';
import {
  findUploadPlaceholder,
  UPLOAD_PLACEHOLDER_PLUGIN_KEY,
} from '../extensions/uploadPlaceholder';

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
  'image/bmp': 'bmp',
  'image/avif': 'avif',
  'image/tiff': 'tiff',
  'image/x-icon': 'ico',
};

const getImageExtension = (file: File): string => {
  const mimeExt = MIME_TO_EXT[file.type.toLowerCase()];
  if (mimeExt) {
    return mimeExt;
  }

  if (file.name && file.name.includes('.')) {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext && /^[a-z0-9]{2,5}$/.test(ext) && ext !== 'blob') {
      return ext;
    }
  }

  const subtype = file.type.split('/')[1]?.split('+')[0]?.toLowerCase();
  if (subtype && /^[a-z0-9]{2,5}$/.test(subtype)) {
    return subtype;
  }

  return 'png';
};

export const normalizeImageFile = (file: File, index = 0): File => {
  const ext = getImageExtension(file);
  const type = file.type || `image/${ext === 'jpg' ? 'jpeg' : ext}`;
  const fileName = `img-${Date.now()}-${index}.${ext}`;
  return new File([file], fileName, { type });
};

const IMAGE_EXT_REGEX = /\.(png|jpe?g|gif|webp|bmp|svg|avif|ico|tiff?)$/i;

export const isImageFile = (file: File): boolean =>
  file.type.startsWith('image/') ||
  (!file.type && IMAGE_EXT_REGEX.test(file.name));

export const extractImageFiles = (dataTransfer: DataTransfer | null): File[] => {
  if (!dataTransfer) {
    return [];
  }

  const files: File[] = [];

  if (dataTransfer.items && dataTransfer.items.length > 0) {
    for (let i = 0; i < dataTransfer.items.length; i++) {
      const item = dataTransfer.items[i];
      if (item.kind === 'file') {
        const file = item.getAsFile();
        if (file && isImageFile(file)) {
          files.push(file);
        }
      }
    }
  }

  if (files.length === 0 && dataTransfer.files && dataTransfer.files.length > 0) {
    for (let i = 0; i < dataTransfer.files.length; i++) {
      const file = dataTransfer.files[i];
      if (isImageFile(file)) {
        files.push(file);
      }
    }
  }

  return files;
};

/**
 * Checks if clipboard HTML contains meaningful text or non-image rich structure
 * (e.g. text/tables copied from Word or Excel, which on Windows also attach a
 * bitmap image/png preview alongside text/html).
 */
export const hasNonImageHtmlContent = (html: string): boolean => {
  if (!html || !html.trim()) {
    return false;
  }

  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const body = doc.body;
    if (!body) {
      return false;
    }

    body.querySelectorAll('style, script').forEach((el) => el.remove());

    if ((body.textContent || '').trim().length > 0) {
      return true;
    }

    if (body.querySelector('table, ul, ol, pre, blockquote, hr, iframe, video, audio')) {
      return true;
    }

    return false;
  }

  const textOnly = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .trim();

  return textOnly.length > 0;
};

const dataUrlToFile = (dataUrl: string, index: number): File | null => {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) {
    return null;
  }

  try {
    const mime = match[1];
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const blob = new Blob([bytes], { type: mime });
    const ext = MIME_TO_EXT[mime.toLowerCase()] || mime.split('/')[1]?.split('+')[0] || 'png';
    return new File([blob], `img-${Date.now()}-${index}.${ext}`, { type: mime });
  } catch {
    return null;
  }
};

/**
 * Extracts data:image/... URLs when pasted HTML contains only inline base64 images
 * (no accompanying text or rich elements) and no binary image file was in clipboard.
 */
export const extractDataUrlImagesFromHtml = (html: string): File[] => {
  if (!html || typeof DOMParser === 'undefined' || hasNonImageHtmlContent(html)) {
    return [];
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const images = Array.from(doc.body?.querySelectorAll('img[src]') || []);
  if (images.length === 0) {
    return [];
  }

  // Only intercept if every <img> in the snippet is a base64 data:image URL
  const allBase64 = images.every((img) =>
    (img.getAttribute('src') || '').startsWith('data:image/'),
  );
  if (!allBase64) {
    return [];
  }

  const files: File[] = [];
  images.forEach((img, index) => {
    const src = img.getAttribute('src');
    if (src) {
      const file = dataUrlToFile(src, index);
      if (file) {
        files.push(file);
      }
    }
  });

  return files;
};

export const readFileAsDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
};

let uploadCounter = 0;

const createPreviewUrls = (files: File[]): string[] => {
  if (
    typeof URL === 'undefined' ||
    typeof URL.createObjectURL !== 'function'
  ) {
    return files.map(() => '');
  }

  return files.map((file) => {
    try {
      return URL.createObjectURL(file);
    } catch {
      return '';
    }
  });
};

const revokePreviewUrls = (urls: string[]): void => {
  if (
    typeof URL === 'undefined' ||
    typeof URL.revokeObjectURL !== 'function'
  ) {
    return;
  }

  urls.forEach((url) => {
    if (url) {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore revoke errors
      }
    }
  });
};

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

export const insertImageFiles = async (
  editor: Editor,
  files: File[] | FileList,
  uploadImage?: EditorConfig['uploadImage'],
  options?: {
    insertPos?: number;
    renameFiles?: boolean;
  },
): Promise<void> => {
  const fileArray = Array.from(files);
  if (
    fileArray.length === 0 ||
    editor.isDestroyed ||
    !editor.isEditable ||
    !editor.schema.nodes.image
  ) {
    return;
  }

  const uploadId = `img-upload-${Date.now()}-${++uploadCounter}`;
  const previewUrls = createPreviewUrls(fileArray);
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
        kind: 'image',
        pos: initialPos,
        previewUrls,
      },
    });
    editor.view.dispatch(tr);
  }

  try {
    let urls: string[] = [];

    if (uploadImage) {
      const payload = options?.renameFiles
        ? fileArray.map((file, index) => normalizeImageFile(file, index))
        : fileArray;
      const uploaded = await uploadImage(payload);
      urls = Array.isArray(uploaded) ? uploaded : [];
    } else {
      urls = await Promise.all(fileArray.map(readFileAsDataURL));
    }

    if (editor.isDestroyed || !editor.isEditable) {
      return;
    }

    const validUrls = urls.filter(
      (url): url is string => typeof url === 'string' && url.trim().length > 0,
    );

    if (validUrls.length === 0) {
      if (hasPlaceholderPlugin) {
        removePlaceholder(editor, uploadId);
      }
      return;
    }

    const nodes = validUrls.map((src) => ({
      type: 'image',
      attrs: { src },
    }));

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
      chain.insertContentAt(targetPos, nodes, {
        updateSelection: shouldUpdateSelection,
      });
    } else {
      chain.insertContent(nodes);
    }

    chain.run();
  } catch (error) {
    console.error('Failed to insert image:', error);
  } finally {
    if (hasPlaceholderPlugin) {
      removePlaceholder(editor, uploadId);
    }
    revokePreviewUrls(previewUrls);
  }
};
