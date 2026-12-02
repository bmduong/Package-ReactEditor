import { Editor } from '@tiptap/react';
import { EditorConfig } from '../types';
export declare const normalizeImageFile: (file: File, index?: number) => File;
export declare const isImageFile: (file: File) => boolean;
export declare const extractImageFiles: (dataTransfer: DataTransfer | null) => File[];
/**
 * Checks if clipboard HTML contains meaningful text or non-image rich structure
 * (e.g. text/tables copied from Word or Excel, which on Windows also attach a
 * bitmap image/png preview alongside text/html).
 */
export declare const hasNonImageHtmlContent: (html: string) => boolean;
/**
 * Extracts data:image/... URLs when pasted HTML contains only inline base64 images
 * (no accompanying text or rich elements) and no binary image file was in clipboard.
 */
export declare const extractDataUrlImagesFromHtml: (html: string) => File[];
export declare const readFileAsDataURL: (file: File) => Promise<string>;
export declare const insertImageFiles: (editor: Editor, files: File[] | FileList, uploadImage?: EditorConfig["uploadImage"], options?: {
    insertPos?: number;
    renameFiles?: boolean;
}) => Promise<void>;
//# sourceMappingURL=image.d.ts.map