import { Editor } from '@tiptap/react';
import { EditorConfig } from '../types';
export declare const extractNonImageFiles: (dataTransfer: DataTransfer | null) => File[];
export declare const insertUploadedFiles: (editor: Editor, files: File[] | FileList, uploadFile?: EditorConfig["uploadFile"], options?: {
    insertPos?: number;
}) => Promise<void>;
//# sourceMappingURL=file.d.ts.map