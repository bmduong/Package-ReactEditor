import React, { memo } from 'react';
import {
  Blockquote,
  Bold,
  BulletList,
  CodeBlock,
  Heading,
  Italic,
  Link,
  OrderedList,
  Strike,
  Underline,
  TextAlign,
  Image,
  Separation,
  Mention,
  File,
} from './components';
import { MenuItem, MenuItems } from '../../types';

const EditorMenu = memo(({ items }: { items: MenuItems }) => {
  return (
    <div className="editor-menu">
      {items.map((name, i) => (
        <Item key={`${name || 'sep'}-${i}`} name={name} />
      ))}
    </div>
  );
});

EditorMenu.displayName = 'EditorMenu';

const Item = memo(({ name }: { name: MenuItem }) => {
  switch (name) {
    case 'bold':
      return <Bold />;
    case 'italic':
      return <Italic />;
    case 'underline':
      return <Underline />;
    case 'strike':
      return <Strike />;
    case 'h1':
      return <Heading level={1} />;
    case 'h2':
      return <Heading level={2} />;
    case 'h3':
      return <Heading level={3} />;
    case 'h4':
      return <Heading level={4} />;
    case 'h5':
      return <Heading level={5} />;
    case 'h6':
      return <Heading level={6} />;
    case 'link':
      return <Link />;
    case 'image':
      return <Image />;
    case 'file':
      return <File />;
    case 'mention':
      return <Mention />;
    case 'bullet-list':
      return <BulletList />;
    case 'ordered-list':
      return <OrderedList />;
    case 'blockquote':
      return <Blockquote />;
    case 'code-block':
      return <CodeBlock />;
    case 'text-align':
      return <TextAlign />;
    default:
      return <Separation />;
  }
});

Item.displayName = 'EditorMenuItem';

export default EditorMenu;
