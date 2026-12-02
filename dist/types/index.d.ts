import React, { FocusEventHandler } from 'react';
export type MenuItem = '' | 'bold' | 'italic' | 'underline' | 'strike' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'link' | 'image' | 'file' | 'mention' | 'blockquote' | 'code-block' | 'bullet-list' | 'ordered-list' | 'text-align';
export type MenuItems = Array<MenuItem>;
export type SuggestionItem = {
    id: number | string;
    label: string;
};
export type FileItem = {
    name: string;
    url: string;
    html?: string;
};
export type EditorProps = {
    config?: EditorConfig;
    value?: string;
    onChange?: (value: string) => void;
    onFocus?: FocusEventHandler<HTMLDivElement>;
    onBlur?: FocusEventHandler<HTMLDivElement>;
};
export type EditorConfig = {
    placeholder?: string;
    menubar?: MenuItems;
    className?: string;
    readOnly?: boolean;
    popupLink?: (previousUrl: string, submit: (url: string) => void) => void;
    uploadImage?: (files: FileList | File[]) => Promise<string[]>;
    uploadFile?: (files: FileList | File[]) => Promise<FileItem[]>;
    getSuggestion?: (query: string) => Array<SuggestionItem>;
    trigger?: (e: React.MouseEvent<HTMLDivElement>) => boolean;
};
export type ResolvedEditorConfig = Omit<EditorConfig, 'placeholder' | 'menubar'> & {
    placeholder: string;
    menubar: MenuItems;
};
//# sourceMappingURL=index.d.ts.map