import React from 'react';
import { SuggestionKeyDownProps, SuggestionProps } from '@tiptap/suggestion';
import { SuggestionItem } from '../types';
export type MentionListRef = {
    onKeyDown: (props: SuggestionKeyDownProps) => boolean;
};
export declare const MentionList: React.ForwardRefExoticComponent<SuggestionProps<SuggestionItem, any> & React.RefAttributes<MentionListRef>>;
//# sourceMappingURL=MentionList.d.ts.map