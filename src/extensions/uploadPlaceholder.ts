import { Extension } from '@tiptap/react';
import { EditorState, Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';

export type UploadKind = 'image' | 'file';

export type UploadPlaceholderAction =
  | {
      add:
        | {
            id: string;
            kind: 'image';
            pos: number;
            previewUrls: string[];
          }
        | {
            id: string;
            kind: 'file';
            pos: number;
            fileNames: string[];
          };
    }
  | {
      remove: {
        id: string;
      };
    };

export const UPLOAD_PLACEHOLDER_PLUGIN_KEY = new PluginKey<DecorationSet>(
  'uploadPlaceholder',
);

const createImageLoadingWidget = (previewUrls: string[]): HTMLElement => {
  const wrapper = document.createElement('span');
  wrapper.className = 'editor-image-loading-group';
  wrapper.contentEditable = 'false';

  previewUrls.forEach((url) => {
    const container = document.createElement('span');
    container.className = 'editor-image-loading';

    if (url) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = '';
      img.draggable = false;
      container.appendChild(img);
    }

    const spinner = document.createElement('span');
    spinner.className = 'editor-image-spinner';
    spinner.setAttribute('aria-label', 'Uploading image');
    container.appendChild(spinner);

    wrapper.appendChild(container);
  });

  return wrapper;
};

const createFileLoadingWidget = (fileNames: string[]): HTMLElement => {
  const wrapper = document.createElement('span');
  wrapper.className = 'editor-file-loading-group';
  wrapper.contentEditable = 'false';

  fileNames.forEach((name) => {
    const pill = document.createElement('span');
    pill.className = 'editor-file-loading';

    const spinner = document.createElement('span');
    spinner.className = 'editor-file-spinner';
    spinner.setAttribute('aria-label', 'Uploading file');
    pill.appendChild(spinner);

    const label = document.createElement('span');
    label.className = 'editor-file-loading-name';
    label.textContent = name || 'Uploading file...';
    pill.appendChild(label);

    wrapper.appendChild(pill);
  });

  return wrapper;
};

export const findUploadPlaceholder = (
  state: EditorState,
  id: string,
): number | null => {
  const decorations = UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(state);
  if (!decorations) {
    return null;
  }

  const found = decorations.find(
    undefined,
    undefined,
    (spec) => spec.id === id,
  );
  return found.length > 0 ? found[0].from : null;
};

export const getUploadingCount = (
  state: EditorState,
  kind?: UploadKind,
): number => {
  const decorations = UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(state);
  if (!decorations) {
    return 0;
  }

  if (!kind) {
    return decorations.find().length;
  }

  return decorations.find(undefined, undefined, (spec) => spec.kind === kind)
    .length;
};

export const UploadPlaceholder = Extension.create({
  name: 'uploadPlaceholder',

  addProseMirrorPlugins() {
    return [
      new Plugin<DecorationSet>({
        key: UPLOAD_PLACEHOLDER_PLUGIN_KEY,
        state: {
          init() {
            return DecorationSet.empty;
          },
          apply(tr, set) {
            let nextSet = set.map(tr.mapping, tr.doc);
            const action = tr.getMeta(UPLOAD_PLACEHOLDER_PLUGIN_KEY) as
              | UploadPlaceholderAction
              | undefined;

            if (action && 'add' in action) {
              const payload = action.add;
              let safePos = Math.min(
                Math.max(payload.pos, 0),
                tr.doc.content.size,
              );
              if (safePos === 0 && tr.doc.firstChild?.isTextblock) {
                safePos = 1;
              }

              const widget = Decoration.widget(
                safePos,
                () =>
                  payload.kind === 'image'
                    ? createImageLoadingWidget(payload.previewUrls)
                    : createFileLoadingWidget(payload.fileNames),
                {
                  id: payload.id,
                  kind: payload.kind,
                  side: 1,
                },
              );
              nextSet = nextSet.add(tr.doc, [widget]);
            } else if (action && 'remove' in action) {
              const found = nextSet.find(
                undefined,
                undefined,
                (spec) => spec.id === action.remove.id,
              );
              if (found.length > 0) {
                nextSet = nextSet.remove(found);
              }
            }

            return nextSet;
          },
        },
        props: {
          attributes(state): { [name: string]: string } {
            if (getUploadingCount(state) > 0) {
              return { class: 'is-uploading' };
            }
            return {};
          },
          decorations(state) {
            return (
              UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(state) ??
              DecorationSet.empty
            );
          },
        },
      }),
    ];
  },
});
