import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';
import { SuggestionKeyDownProps, SuggestionProps } from '@tiptap/suggestion';
import { SuggestionItem } from '../types';

export type MentionListRef = {
  onKeyDown: (props: SuggestionKeyDownProps) => boolean;
};

export const MentionList = forwardRef<
  MentionListRef,
  SuggestionProps<SuggestionItem>
>((props, ref) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [props.items]);

  const selectItem = (index: number) => {
    const item = props.items[index];
    if (item) {
      props.command(item);
    }
  };

  useImperativeHandle(
    ref,
    () => ({
      onKeyDown: ({ event }) => {
        const total = props.items.length;
        if (total === 0) {
          return false;
        }

        if (event.key === 'ArrowUp') {
          setSelectedIndex((prev) => (prev + total - 1) % total);
          return true;
        }

        if (event.key === 'ArrowDown') {
          setSelectedIndex((prev) => (prev + 1) % total);
          return true;
        }

        if (event.key === 'Enter') {
          selectItem(selectedIndex);
          return true;
        }

        return false;
      },
    }),
    [props.items, props.command, selectedIndex],
  );

  return (
    <div className="dropdown-suggestion">
      {props.items.length ? (
        props.items.map((item, index) => (
          <a
            className={index === selectedIndex ? 'is-selected' : ''}
            key={item.id ?? index}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => selectItem(index)}
          >
            {item.label}
          </a>
        ))
      ) : (
        <div className="item">No result</div>
      )}
    </div>
  );
});

MentionList.displayName = 'MentionList';
