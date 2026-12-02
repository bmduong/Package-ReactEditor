import { Extension } from '@tiptap/react';
import { EditorState, PluginKey } from '@tiptap/pm/state';
import { DecorationSet } from '@tiptap/pm/view';
export type UploadKind = 'image' | 'file';
export type UploadPlaceholderAction = {
    add: {
        id: string;
        kind: 'image';
        pos: number;
        previewUrls: string[];
    } | {
        id: string;
        kind: 'file';
        pos: number;
        fileNames: string[];
    };
} | {
    remove: {
        id: string;
    };
};
export declare const UPLOAD_PLACEHOLDER_PLUGIN_KEY: PluginKey<DecorationSet>;
export declare const findUploadPlaceholder: (state: EditorState, id: string) => number | null;
export declare const getUploadingCount: (state: EditorState, kind?: UploadKind) => number;
export declare const UploadPlaceholder: Extension<any, any>;
//# sourceMappingURL=uploadPlaceholder.d.ts.map