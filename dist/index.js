'use strict';

var require$$0 = require('react');
var react = require('@tiptap/react');
var Placeholder = require('@tiptap/extension-placeholder');
var Underline$1 = require('@tiptap/extension-underline');
var Strike$1 = require('@tiptap/extension-strike');
var Link$1 = require('@tiptap/extension-link');
var Bold$1 = require('@tiptap/extension-bold');
var Italic$1 = require('@tiptap/extension-italic');
var BulletList$1 = require('@tiptap/extension-bullet-list');
var ListItem = require('@tiptap/extension-list-item');
var Document = require('@tiptap/extension-document');
var Paragraph = require('@tiptap/extension-paragraph');
var Text = require('@tiptap/extension-text');
var OrderedList$1 = require('@tiptap/extension-ordered-list');
var Blockquote$1 = require('@tiptap/extension-blockquote');
var CodeBlock$1 = require('@tiptap/extension-code-block');
var Heading$1 = require('@tiptap/extension-heading');
var TextAlign$1 = require('@tiptap/extension-text-align');
var Image$1 = require('@tiptap/extension-image');
var Mention$1 = require('@tiptap/extension-mention');
var tippy = require('tippy.js');
var state = require('@tiptap/pm/state');
var view = require('@tiptap/pm/view');
var ui = require('@fancyapps/ui');

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production = {};

/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_production;

function requireReactJsxRuntime_production () {
	if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
	hasRequiredReactJsxRuntime_production = 1;
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
	  var key = null;
	  void 0 !== maybeKey && (key = "" + maybeKey);
	  void 0 !== config.key && (key = "" + config.key);
	  if ("key" in config) {
	    maybeKey = {};
	    for (var propName in config)
	      "key" !== propName && (maybeKey[propName] = config[propName]);
	  } else maybeKey = config;
	  config = maybeKey.ref;
	  return {
	    $$typeof: REACT_ELEMENT_TYPE,
	    type: type,
	    key: key,
	    ref: void 0 !== config ? config : null,
	    props: maybeKey
	  };
	}
	reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
	reactJsxRuntime_production.jsx = jsxProd;
	reactJsxRuntime_production.jsxs = jsxProd;
	return reactJsxRuntime_production;
}

var reactJsxRuntime_development = {};

/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredReactJsxRuntime_development;

function requireReactJsxRuntime_development () {
	if (hasRequiredReactJsxRuntime_development) return reactJsxRuntime_development;
	hasRequiredReactJsxRuntime_development = 1;
	"production" !== process.env.NODE_ENV &&
	  (function () {
	    function getComponentNameFromType(type) {
	      if (null == type) return null;
	      if ("function" === typeof type)
	        return type.$$typeof === REACT_CLIENT_REFERENCE
	          ? null
	          : type.displayName || type.name || null;
	      if ("string" === typeof type) return type;
	      switch (type) {
	        case REACT_FRAGMENT_TYPE:
	          return "Fragment";
	        case REACT_PROFILER_TYPE:
	          return "Profiler";
	        case REACT_STRICT_MODE_TYPE:
	          return "StrictMode";
	        case REACT_SUSPENSE_TYPE:
	          return "Suspense";
	        case REACT_SUSPENSE_LIST_TYPE:
	          return "SuspenseList";
	        case REACT_ACTIVITY_TYPE:
	          return "Activity";
	      }
	      if ("object" === typeof type)
	        switch (
	          ("number" === typeof type.tag &&
	            console.error(
	              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
	            ),
	          type.$$typeof)
	        ) {
	          case REACT_PORTAL_TYPE:
	            return "Portal";
	          case REACT_CONTEXT_TYPE:
	            return (type.displayName || "Context") + ".Provider";
	          case REACT_CONSUMER_TYPE:
	            return (type._context.displayName || "Context") + ".Consumer";
	          case REACT_FORWARD_REF_TYPE:
	            var innerType = type.render;
	            type = type.displayName;
	            type ||
	              ((type = innerType.displayName || innerType.name || ""),
	              (type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef"));
	            return type;
	          case REACT_MEMO_TYPE:
	            return (
	              (innerType = type.displayName || null),
	              null !== innerType
	                ? innerType
	                : getComponentNameFromType(type.type) || "Memo"
	            );
	          case REACT_LAZY_TYPE:
	            innerType = type._payload;
	            type = type._init;
	            try {
	              return getComponentNameFromType(type(innerType));
	            } catch (x) {}
	        }
	      return null;
	    }
	    function testStringCoercion(value) {
	      return "" + value;
	    }
	    function checkKeyStringCoercion(value) {
	      try {
	        testStringCoercion(value);
	        var JSCompiler_inline_result = !1;
	      } catch (e) {
	        JSCompiler_inline_result = true;
	      }
	      if (JSCompiler_inline_result) {
	        JSCompiler_inline_result = console;
	        var JSCompiler_temp_const = JSCompiler_inline_result.error;
	        var JSCompiler_inline_result$jscomp$0 =
	          ("function" === typeof Symbol &&
	            Symbol.toStringTag &&
	            value[Symbol.toStringTag]) ||
	          value.constructor.name ||
	          "Object";
	        JSCompiler_temp_const.call(
	          JSCompiler_inline_result,
	          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
	          JSCompiler_inline_result$jscomp$0
	        );
	        return testStringCoercion(value);
	      }
	    }
	    function getTaskName(type) {
	      if (type === REACT_FRAGMENT_TYPE) return "<>";
	      if (
	        "object" === typeof type &&
	        null !== type &&
	        type.$$typeof === REACT_LAZY_TYPE
	      )
	        return "<...>";
	      try {
	        var name = getComponentNameFromType(type);
	        return name ? "<" + name + ">" : "<...>";
	      } catch (x) {
	        return "<...>";
	      }
	    }
	    function getOwner() {
	      var dispatcher = ReactSharedInternals.A;
	      return null === dispatcher ? null : dispatcher.getOwner();
	    }
	    function UnknownOwner() {
	      return Error("react-stack-top-frame");
	    }
	    function hasValidKey(config) {
	      if (hasOwnProperty.call(config, "key")) {
	        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
	        if (getter && getter.isReactWarning) return false;
	      }
	      return void 0 !== config.key;
	    }
	    function defineKeyPropWarningGetter(props, displayName) {
	      function warnAboutAccessingKey() {
	        specialPropKeyWarningShown ||
	          ((specialPropKeyWarningShown = true),
	          console.error(
	            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
	            displayName
	          ));
	      }
	      warnAboutAccessingKey.isReactWarning = true;
	      Object.defineProperty(props, "key", {
	        get: warnAboutAccessingKey,
	        configurable: true
	      });
	    }
	    function elementRefGetterWithDeprecationWarning() {
	      var componentName = getComponentNameFromType(this.type);
	      didWarnAboutElementRef[componentName] ||
	        ((didWarnAboutElementRef[componentName] = true),
	        console.error(
	          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
	        ));
	      componentName = this.props.ref;
	      return void 0 !== componentName ? componentName : null;
	    }
	    function ReactElement(
	      type,
	      key,
	      self,
	      source,
	      owner,
	      props,
	      debugStack,
	      debugTask
	    ) {
	      self = props.ref;
	      type = {
	        $$typeof: REACT_ELEMENT_TYPE,
	        type: type,
	        key: key,
	        props: props,
	        _owner: owner
	      };
	      null !== (void 0 !== self ? self : null)
	        ? Object.defineProperty(type, "ref", {
	            enumerable: false,
	            get: elementRefGetterWithDeprecationWarning
	          })
	        : Object.defineProperty(type, "ref", { enumerable: false, value: null });
	      type._store = {};
	      Object.defineProperty(type._store, "validated", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: 0
	      });
	      Object.defineProperty(type, "_debugInfo", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: null
	      });
	      Object.defineProperty(type, "_debugStack", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugStack
	      });
	      Object.defineProperty(type, "_debugTask", {
	        configurable: false,
	        enumerable: false,
	        writable: true,
	        value: debugTask
	      });
	      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
	      return type;
	    }
	    function jsxDEVImpl(
	      type,
	      config,
	      maybeKey,
	      isStaticChildren,
	      source,
	      self,
	      debugStack,
	      debugTask
	    ) {
	      var children = config.children;
	      if (void 0 !== children)
	        if (isStaticChildren)
	          if (isArrayImpl(children)) {
	            for (
	              isStaticChildren = 0;
	              isStaticChildren < children.length;
	              isStaticChildren++
	            )
	              validateChildKeys(children[isStaticChildren]);
	            Object.freeze && Object.freeze(children);
	          } else
	            console.error(
	              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
	            );
	        else validateChildKeys(children);
	      if (hasOwnProperty.call(config, "key")) {
	        children = getComponentNameFromType(type);
	        var keys = Object.keys(config).filter(function (k) {
	          return "key" !== k;
	        });
	        isStaticChildren =
	          0 < keys.length
	            ? "{key: someKey, " + keys.join(": ..., ") + ": ...}"
	            : "{key: someKey}";
	        didWarnAboutKeySpread[children + isStaticChildren] ||
	          ((keys =
	            0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}"),
	          console.error(
	            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
	            isStaticChildren,
	            children,
	            keys,
	            children
	          ),
	          (didWarnAboutKeySpread[children + isStaticChildren] = true));
	      }
	      children = null;
	      void 0 !== maybeKey &&
	        (checkKeyStringCoercion(maybeKey), (children = "" + maybeKey));
	      hasValidKey(config) &&
	        (checkKeyStringCoercion(config.key), (children = "" + config.key));
	      if ("key" in config) {
	        maybeKey = {};
	        for (var propName in config)
	          "key" !== propName && (maybeKey[propName] = config[propName]);
	      } else maybeKey = config;
	      children &&
	        defineKeyPropWarningGetter(
	          maybeKey,
	          "function" === typeof type
	            ? type.displayName || type.name || "Unknown"
	            : type
	        );
	      return ReactElement(
	        type,
	        children,
	        self,
	        source,
	        getOwner(),
	        maybeKey,
	        debugStack,
	        debugTask
	      );
	    }
	    function validateChildKeys(node) {
	      "object" === typeof node &&
	        null !== node &&
	        node.$$typeof === REACT_ELEMENT_TYPE &&
	        node._store &&
	        (node._store.validated = 1);
	    }
	    var React = require$$0,
	      REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
	      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
	      REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
	      REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
	      REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	    var REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
	      REACT_CONTEXT_TYPE = Symbol.for("react.context"),
	      REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
	      REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
	      REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"),
	      REACT_MEMO_TYPE = Symbol.for("react.memo"),
	      REACT_LAZY_TYPE = Symbol.for("react.lazy"),
	      REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
	      REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"),
	      ReactSharedInternals =
	        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
	      hasOwnProperty = Object.prototype.hasOwnProperty,
	      isArrayImpl = Array.isArray,
	      createTask = console.createTask
	        ? console.createTask
	        : function () {
	            return null;
	          };
	    React = {
	      "react-stack-bottom-frame": function (callStackForError) {
	        return callStackForError();
	      }
	    };
	    var specialPropKeyWarningShown;
	    var didWarnAboutElementRef = {};
	    var unknownOwnerDebugStack = React["react-stack-bottom-frame"].bind(
	      React,
	      UnknownOwner
	    )();
	    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
	    var didWarnAboutKeySpread = {};
	    reactJsxRuntime_development.Fragment = REACT_FRAGMENT_TYPE;
	    reactJsxRuntime_development.jsx = function (type, config, maybeKey, source, self) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        false,
	        source,
	        self,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	    reactJsxRuntime_development.jsxs = function (type, config, maybeKey, source, self) {
	      var trackActualOwner =
	        1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
	      return jsxDEVImpl(
	        type,
	        config,
	        maybeKey,
	        true,
	        source,
	        self,
	        trackActualOwner
	          ? Error("react-stack-top-frame")
	          : unknownOwnerDebugStack,
	        trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
	      );
	    };
	  })();
	return reactJsxRuntime_development;
}

var hasRequiredJsxRuntime;

function requireJsxRuntime () {
	if (hasRequiredJsxRuntime) return jsxRuntime.exports;
	hasRequiredJsxRuntime = 1;

	if (process.env.NODE_ENV === 'production') {
	  jsxRuntime.exports = requireReactJsxRuntime_production();
	} else {
	  jsxRuntime.exports = requireReactJsxRuntime_development();
	}
	return jsxRuntime.exports;
}

var jsxRuntimeExports = requireJsxRuntime();

const EditorContext = require$$0.createContext(null);
const EditorProvider = ({ children, store, }) => {
    return (jsxRuntimeExports.jsx(EditorContext.Provider, { value: store, children: children }));
};

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

const UPLOAD_PLACEHOLDER_PLUGIN_KEY = new state.PluginKey('uploadPlaceholder');
const createImageLoadingWidget = (previewUrls) => {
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
const createFileLoadingWidget = (fileNames) => {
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
const findUploadPlaceholder = (state, id) => {
    const decorations = UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(state);
    if (!decorations) {
        return null;
    }
    const found = decorations.find(undefined, undefined, (spec) => spec.id === id);
    return found.length > 0 ? found[0].from : null;
};
const getUploadingCount = (state, kind) => {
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
const UploadPlaceholder = react.Extension.create({
    name: 'uploadPlaceholder',
    addProseMirrorPlugins() {
        return [
            new state.Plugin({
                key: UPLOAD_PLACEHOLDER_PLUGIN_KEY,
                state: {
                    init() {
                        return view.DecorationSet.empty;
                    },
                    apply(tr, set) {
                        var _a;
                        let nextSet = set.map(tr.mapping, tr.doc);
                        const action = tr.getMeta(UPLOAD_PLACEHOLDER_PLUGIN_KEY);
                        if (action && 'add' in action) {
                            const payload = action.add;
                            let safePos = Math.min(Math.max(payload.pos, 0), tr.doc.content.size);
                            if (safePos === 0 && ((_a = tr.doc.firstChild) === null || _a === void 0 ? void 0 : _a.isTextblock)) {
                                safePos = 1;
                            }
                            const widget = view.Decoration.widget(safePos, () => payload.kind === 'image'
                                ? createImageLoadingWidget(payload.previewUrls)
                                : createFileLoadingWidget(payload.fileNames), {
                                id: payload.id,
                                kind: payload.kind,
                                side: 1,
                            });
                            nextSet = nextSet.add(tr.doc, [widget]);
                        }
                        else if (action && 'remove' in action) {
                            const found = nextSet.find(undefined, undefined, (spec) => spec.id === action.remove.id);
                            if (found.length > 0) {
                                nextSet = nextSet.remove(found);
                            }
                        }
                        return nextSet;
                    },
                },
                props: {
                    attributes(state) {
                        if (getUploadingCount(state) > 0) {
                            return { class: 'is-uploading' };
                        }
                        return {};
                    },
                    decorations(state) {
                        var _a;
                        return ((_a = UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(state)) !== null && _a !== void 0 ? _a : view.DecorationSet.empty);
                    },
                },
            }),
        ];
    },
});

const MIME_TO_EXT = {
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
const getImageExtension = (file) => {
    var _a, _b, _c;
    const mimeExt = MIME_TO_EXT[file.type.toLowerCase()];
    if (mimeExt) {
        return mimeExt;
    }
    if (file.name && file.name.includes('.')) {
        const ext = (_a = file.name.split('.').pop()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        if (ext && /^[a-z0-9]{2,5}$/.test(ext) && ext !== 'blob') {
            return ext;
        }
    }
    const subtype = (_c = (_b = file.type.split('/')[1]) === null || _b === void 0 ? void 0 : _b.split('+')[0]) === null || _c === void 0 ? void 0 : _c.toLowerCase();
    if (subtype && /^[a-z0-9]{2,5}$/.test(subtype)) {
        return subtype;
    }
    return 'png';
};
const normalizeImageFile = (file, index = 0) => {
    const ext = getImageExtension(file);
    const type = file.type || `image/${ext === 'jpg' ? 'jpeg' : ext}`;
    const fileName = `img-${Date.now()}-${index}.${ext}`;
    return new File([file], fileName, { type });
};
const IMAGE_EXT_REGEX = /\.(png|jpe?g|gif|webp|bmp|svg|avif|ico|tiff?)$/i;
const isImageFile = (file) => file.type.startsWith('image/') ||
    (!file.type && IMAGE_EXT_REGEX.test(file.name));
const extractImageFiles = (dataTransfer) => {
    if (!dataTransfer) {
        return [];
    }
    const files = [];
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
const hasNonImageHtmlContent = (html) => {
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
const dataUrlToFile = (dataUrl, index) => {
    var _a;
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
        const ext = MIME_TO_EXT[mime.toLowerCase()] || ((_a = mime.split('/')[1]) === null || _a === void 0 ? void 0 : _a.split('+')[0]) || 'png';
        return new File([blob], `img-${Date.now()}-${index}.${ext}`, { type: mime });
    }
    catch (_b) {
        return null;
    }
};
/**
 * Extracts data:image/... URLs when pasted HTML contains only inline base64 images
 * (no accompanying text or rich elements) and no binary image file was in clipboard.
 */
const extractDataUrlImagesFromHtml = (html) => {
    var _a;
    if (!html || typeof DOMParser === 'undefined' || hasNonImageHtmlContent(html)) {
        return [];
    }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const images = Array.from(((_a = doc.body) === null || _a === void 0 ? void 0 : _a.querySelectorAll('img[src]')) || []);
    if (images.length === 0) {
        return [];
    }
    // Only intercept if every <img> in the snippet is a base64 data:image URL
    const allBase64 = images.every((img) => (img.getAttribute('src') || '').startsWith('data:image/'));
    if (!allBase64) {
        return [];
    }
    const files = [];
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
const readFileAsDataURL = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error || new Error('Failed to read image file'));
        reader.readAsDataURL(file);
    });
};
let uploadCounter = 0;
const createPreviewUrls = (files) => {
    if (typeof URL === 'undefined' ||
        typeof URL.createObjectURL !== 'function') {
        return files.map(() => '');
    }
    return files.map((file) => {
        try {
            return URL.createObjectURL(file);
        }
        catch (_a) {
            return '';
        }
    });
};
const revokePreviewUrls = (urls) => {
    if (typeof URL === 'undefined' ||
        typeof URL.revokeObjectURL !== 'function') {
        return;
    }
    urls.forEach((url) => {
        if (url) {
            try {
                URL.revokeObjectURL(url);
            }
            catch (_a) {
                // Ignore revoke errors
            }
        }
    });
};
const removePlaceholder$1 = (editor, id) => {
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
const insertImageFiles = (editor, files, uploadImage, options) => __awaiter(void 0, void 0, void 0, function* () {
    const fileArray = Array.from(files);
    if (fileArray.length === 0 ||
        editor.isDestroyed ||
        !editor.isEditable ||
        !editor.schema.nodes.image) {
        return;
    }
    const uploadId = `img-upload-${Date.now()}-${++uploadCounter}`;
    const previewUrls = createPreviewUrls(fileArray);
    const hasPlaceholderPlugin = Boolean(editor.view && UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(editor.state));
    const initialPos = typeof (options === null || options === void 0 ? void 0 : options.insertPos) === 'number'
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
        let urls = [];
        if (uploadImage) {
            const payload = (options === null || options === void 0 ? void 0 : options.renameFiles)
                ? fileArray.map((file, index) => normalizeImageFile(file, index))
                : fileArray;
            const uploaded = yield uploadImage(payload);
            urls = Array.isArray(uploaded) ? uploaded : [];
        }
        else {
            urls = yield Promise.all(fileArray.map(readFileAsDataURL));
        }
        if (editor.isDestroyed || !editor.isEditable) {
            return;
        }
        const validUrls = urls.filter((url) => typeof url === 'string' && url.trim().length > 0);
        if (validUrls.length === 0) {
            if (hasPlaceholderPlugin) {
                removePlaceholder$1(editor, uploadId);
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
        const targetPos = placeholderPos !== null
            ? placeholderPos
            : typeof (options === null || options === void 0 ? void 0 : options.insertPos) === 'number'
                ? Math.min(Math.max(options.insertPos, 0), editor.state.doc.content.size)
                : null;
        const shouldUpdateSelection = targetPos === null ||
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
        }
        else {
            chain.insertContent(nodes);
        }
        chain.run();
    }
    catch (error) {
        console.error('Failed to insert image:', error);
    }
    finally {
        if (hasPlaceholderPlugin) {
            removePlaceholder$1(editor, uploadId);
        }
        revokePreviewUrls(previewUrls);
    }
});

let fileUploadCounter = 0;
const escapeHtml = (value) => value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const removePlaceholder = (editor, id) => {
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
const extractNonImageFiles = (dataTransfer) => {
    if (!dataTransfer) {
        return [];
    }
    const files = [];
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
const insertUploadedFiles = (editor, files, uploadFile, options) => __awaiter(void 0, void 0, void 0, function* () {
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
    const hasPlaceholderPlugin = Boolean(editor.view && UPLOAD_PLACEHOLDER_PLUGIN_KEY.getState(editor.state));
    const initialPos = typeof (options === null || options === void 0 ? void 0 : options.insertPos) === 'number'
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
        const list = yield uploadFile(fileArray);
        if (editor.isDestroyed || !editor.isEditable || !Array.isArray(list)) {
            return;
        }
        const html = list
            .filter((item) => item && (item.html || item.url))
            .map((item) => item.html ||
            `<a href="${escapeHtml(item.url)}" target="_blank">${escapeHtml(item.name || item.url)}</a>`)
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
        const targetPos = placeholderPos !== null
            ? placeholderPos
            : typeof (options === null || options === void 0 ? void 0 : options.insertPos) === 'number'
                ? Math.min(Math.max(options.insertPos, 0), editor.state.doc.content.size)
                : null;
        const shouldUpdateSelection = targetPos === null ||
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
        }
        else {
            chain.insertContent(html);
        }
        chain.run();
    }
    catch (error) {
        console.error('Failed to upload file:', error);
    }
    finally {
        if (hasPlaceholderPlugin) {
            removePlaceholder(editor, uploadId);
        }
    }
});

const MentionList = require$$0.forwardRef((props, ref) => {
    const [selectedIndex, setSelectedIndex] = require$$0.useState(0);
    require$$0.useEffect(() => {
        setSelectedIndex(0);
    }, [props.items]);
    const selectItem = (index) => {
        const item = props.items[index];
        if (item) {
            props.command(item);
        }
    };
    require$$0.useImperativeHandle(ref, () => ({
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
    }), [props.items, props.command, selectedIndex]);
    return (jsxRuntimeExports.jsx("div", { className: "dropdown-suggestion", children: props.items.length ? (props.items.map((item, index) => {
            var _a;
            return (jsxRuntimeExports.jsx("a", { className: index === selectedIndex ? 'is-selected' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => selectItem(index), children: item.label }, (_a = item.id) !== null && _a !== void 0 ? _a : index));
        })) : (jsxRuntimeExports.jsx("div", { className: "item", children: "No result" })) }));
});
MentionList.displayName = 'MentionList';

const useEditorData = () => {
    const store = require$$0.useContext(EditorContext);
    if (!store) {
        throw new Error('Editor not initialized');
    }
    return store;
};

const Blockquote = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('blockquote'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Blockquote", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleBlockquote().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }), jsxRuntimeExports.jsx("path", { d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" })] }) }));
});
Blockquote.displayName = 'BlockquoteMenuItem';

const Bold = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('bold'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Bold", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleBold().run(), children: jsxRuntimeExports.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: jsxRuntimeExports.jsx("path", { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }) }) }));
});
Bold.displayName = 'BoldMenuItem';

const BulletList = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('bulletList'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Bulleted List", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleBulletList().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M3 12h.01" }), jsxRuntimeExports.jsx("path", { d: "M3 18h.01" }), jsxRuntimeExports.jsx("path", { d: "M3 6h.01" }), jsxRuntimeExports.jsx("path", { d: "M8 12h13" }), jsxRuntimeExports.jsx("path", { d: "M8 18h13" }), jsxRuntimeExports.jsx("path", { d: "M8 6h13" })] }) }));
});
BulletList.displayName = 'BulletListMenuItem';

const CodeBlock = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('codeBlock'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Code Block", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleCodeBlock().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("polyline", { points: "16 18 22 12 16 6" }), jsxRuntimeExports.jsx("polyline", { points: "8 6 2 12 8 18" })] }) }));
});
CodeBlock.displayName = 'CodeBlockMenuItem';

const File$1 = require$$0.memo(() => {
    const { editor, configRef } = useEditorData();
    const inputRef = require$$0.useRef(null);
    const isUploading = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => getUploadingCount(currentEditor.state, 'file') > 0,
    });
    const handleChange = require$$0.useCallback((e) => {
        const files = e.target.files;
        if (!(files === null || files === void 0 ? void 0 : files.length)) {
            return;
        }
        const selectedFiles = Array.from(files);
        e.target.value = '';
        void insertUploadedFiles(editor, selectedFiles, configRef.current.uploadFile);
    }, [editor, configRef]);
    const handleClick = require$$0.useCallback(() => {
        var _a;
        (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.click();
    }, []);
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("input", { ref: inputRef, type: "file", multiple: true, accept: ".doc,.docx,.xls,.xlsx,.ppt,.pptx,.pdf,.txt", style: { display: 'none' }, onChange: handleChange }), jsxRuntimeExports.jsx("a", { title: isUploading ? 'Uploading file...' : 'Add File', className: isUploading ? 'loading' : '', "aria-busy": isUploading, onMouseDown: (e) => e.preventDefault(), onClick: handleClick, children: isUploading ? (jsxRuntimeExports.jsx("svg", { className: "editor-icon-spin", xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) })) : (jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M13.234 20.252 21 12.3" }), jsxRuntimeExports.jsx("path", { d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" })] })) })] }));
});
File$1.displayName = 'FileMenuItem';

const Svg$1 = require$$0.memo(({ level }) => {
    return (jsxRuntimeExports.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: level === 1 ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" }), jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("path", { d: "m17 12 3-2v8" })] })) : level === 2 ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" }), jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("path", { d: "M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1" })] })) : level === 3 ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" }), jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("path", { d: "M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2" }), jsxRuntimeExports.jsx("path", { d: "M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2" })] })) : level === 4 ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("path", { d: "M17 10v3a1 1 0 0 0 1 1h3" }), jsxRuntimeExports.jsx("path", { d: "M21 10v8" }), jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" })] })) : level === 5 ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" }), jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("path", { d: "M17 13v-3h4" }), jsxRuntimeExports.jsx("path", { d: "M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17" })] })) : (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M4 12h8" }), jsxRuntimeExports.jsx("path", { d: "M4 18V6" }), jsxRuntimeExports.jsx("path", { d: "M12 18V6" }), jsxRuntimeExports.jsx("circle", { cx: "19", cy: "16", r: "2" }), jsxRuntimeExports.jsx("path", { d: "M20 10c-2 2-3 3.5-3 6" })] })) }));
});
Svg$1.displayName = 'HeadingSvg';
const Heading = require$$0.memo(({ level }) => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('heading', { level }),
    });
    return (jsxRuntimeExports.jsx("a", { title: `Heading ${level}`, className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleHeading({ level }).run(), children: jsxRuntimeExports.jsx(Svg$1, { level: level }) }));
});
Heading.displayName = 'HeadingMenuItem';

const Image = require$$0.memo(() => {
    const { editor, configRef } = useEditorData();
    const inputRef = require$$0.useRef(null);
    const isUploading = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => getUploadingCount(currentEditor.state, 'image') > 0,
    });
    const handleChange = require$$0.useCallback((e) => {
        const files = e.target.files;
        if (!(files === null || files === void 0 ? void 0 : files.length)) {
            return;
        }
        const selectedFiles = Array.from(files);
        e.target.value = '';
        void insertImageFiles(editor, selectedFiles, configRef.current.uploadImage, { renameFiles: false });
    }, [editor, configRef]);
    const handleClick = require$$0.useCallback(() => {
        var _a;
        (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.click();
    }, []);
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("input", { ref: inputRef, type: "file", multiple: true, accept: "image/*,.jpg,.jpeg,.png,.gif,.webp", style: { display: 'none' }, onChange: handleChange }), jsxRuntimeExports.jsx("a", { title: isUploading ? 'Uploading image...' : 'Add Image', className: isUploading ? 'loading' : '', "aria-busy": isUploading, onMouseDown: (e) => e.preventDefault(), onClick: handleClick, children: isUploading ? (jsxRuntimeExports.jsx("svg", { className: "editor-icon-spin", xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) })) : (jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), jsxRuntimeExports.jsx("circle", { cx: "9", cy: "9", r: "2" }), jsxRuntimeExports.jsx("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] })) })] }));
});
Image.displayName = 'ImageMenuItem';

const Italic = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('italic'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Italic", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleItalic().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("line", { x1: "19", x2: "10", y1: "4", y2: "4" }), jsxRuntimeExports.jsx("line", { x1: "14", x2: "5", y1: "20", y2: "20" }), jsxRuntimeExports.jsx("line", { x1: "15", x2: "9", y1: "4", y2: "20" })] }) }));
});
Italic.displayName = 'ItalicMenuItem';

const Link = require$$0.memo(() => {
    const { editor, configRef } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('link'),
    });
    const setLink = require$$0.useCallback(() => {
        const previousUrl = editor.getAttributes('link').href || '';
        const run = (url) => {
            if (editor.isDestroyed) {
                return;
            }
            if (!url) {
                if (previousUrl) {
                    editor.chain().focus().extendMarkRange('link').unsetLink().run();
                }
                return;
            }
            try {
                editor
                    .chain()
                    .focus()
                    .extendMarkRange('link')
                    .setLink({ href: url })
                    .run();
            }
            catch (_a) {
                //
            }
        };
        const popupLink = configRef.current.popupLink;
        if (popupLink) {
            popupLink(previousUrl, run);
        }
        else {
            const url = window.prompt('URL', previousUrl);
            if (url === null) {
                return;
            }
            run(url);
        }
    }, [editor, configRef]);
    return (jsxRuntimeExports.jsx("a", { title: "Link", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: setLink, children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }), jsxRuntimeExports.jsx("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })] }) }));
});
Link.displayName = 'LinkMenuItem';

const Mention = require$$0.memo(() => {
    const { editor } = useEditorData();
    return (jsxRuntimeExports.jsx("a", { title: "Mention", onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().insertContent(' @').run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "4" }), jsxRuntimeExports.jsx("path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" })] }) }));
});
Mention.displayName = 'MentionMenuItem';

const OrderedList = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('orderedList'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Ordered List", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleOrderedList().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M10 12h11" }), jsxRuntimeExports.jsx("path", { d: "M10 18h11" }), jsxRuntimeExports.jsx("path", { d: "M10 6h11" }), jsxRuntimeExports.jsx("path", { d: "M4 10h2" }), jsxRuntimeExports.jsx("path", { d: "M4 6h1v4" }), jsxRuntimeExports.jsx("path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" })] }) }));
});
OrderedList.displayName = 'OrderedListMenuItem';

const Separation = require$$0.memo(() => {
    return jsxRuntimeExports.jsx("span", { className: "separation" });
});

const Strike = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('strike'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Strike", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleStrike().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M16 4H9a3 3 0 0 0-2.83 4" }), jsxRuntimeExports.jsx("path", { d: "M14 12a4 4 0 0 1 0 8H6" }), jsxRuntimeExports.jsx("line", { x1: "4", x2: "20", y1: "12", y2: "12" })] }) }));
});
Strike.displayName = 'StrikeMenuItem';

const Svg = require$$0.memo(({ type }) => {
    return (jsxRuntimeExports.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: type === 'left' ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M15 12H3" }), jsxRuntimeExports.jsx("path", { d: "M17 18H3" }), jsxRuntimeExports.jsx("path", { d: "M21 6H3" })] })) : type === 'center' ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M17 12H7" }), jsxRuntimeExports.jsx("path", { d: "M19 18H5" }), jsxRuntimeExports.jsx("path", { d: "M21 6H3" })] })) : type === 'right' ? (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M21 12H9" }), jsxRuntimeExports.jsx("path", { d: "M21 18H7" }), jsxRuntimeExports.jsx("path", { d: "M21 6H3" })] })) : (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("path", { d: "M3 12h18" }), jsxRuntimeExports.jsx("path", { d: "M3 18h18" }), jsxRuntimeExports.jsx("path", { d: "M3 6h18" })] })) }));
});
Svg.displayName = 'TextAlignSvg';
const TextAlign = require$$0.memo(() => {
    const { editor } = useEditorData();
    const activeAlign = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => {
            if (currentEditor.isActive({ textAlign: 'justify' }))
                return 'justify';
            if (currentEditor.isActive({ textAlign: 'center' }))
                return 'center';
            if (currentEditor.isActive({ textAlign: 'right' }))
                return 'right';
            if (currentEditor.isActive({ textAlign: 'left' }))
                return 'left';
            return null;
        },
    });
    return (jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [jsxRuntimeExports.jsx("a", { title: "Alignment Justify", className: activeAlign === 'justify' ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().setTextAlign('justify').run(), children: jsxRuntimeExports.jsx(Svg, { type: "justify" }) }), jsxRuntimeExports.jsx("a", { title: "Alignment Left", className: activeAlign === 'left' ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().setTextAlign('left').run(), children: jsxRuntimeExports.jsx(Svg, { type: "left" }) }), jsxRuntimeExports.jsx("a", { title: "Alignment Center", className: activeAlign === 'center' ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().setTextAlign('center').run(), children: jsxRuntimeExports.jsx(Svg, { type: "center" }) }), jsxRuntimeExports.jsx("a", { title: "Alignment Right", className: activeAlign === 'right' ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().setTextAlign('right').run(), children: jsxRuntimeExports.jsx(Svg, { type: "right" }) })] }));
});
TextAlign.displayName = 'TextAlignMenuItem';

const Underline = require$$0.memo(() => {
    const { editor } = useEditorData();
    const isActive = react.useEditorState({
        editor,
        selector: ({ editor: currentEditor }) => currentEditor.isActive('underline'),
    });
    return (jsxRuntimeExports.jsx("a", { title: "Underline", className: isActive ? 'active' : '', onMouseDown: (e) => e.preventDefault(), onClick: () => editor.chain().focus().toggleUnderline().run(), children: jsxRuntimeExports.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [jsxRuntimeExports.jsx("path", { d: "M6 4v6a6 6 0 0 0 12 0V4" }), jsxRuntimeExports.jsx("line", { x1: "4", x2: "20", y1: "20", y2: "20" })] }) }));
});
Underline.displayName = 'UnderlineMenuItem';

const EditorMenu = require$$0.memo(({ items }) => {
    return (jsxRuntimeExports.jsx("div", { className: "editor-menu", children: items.map((name, i) => (jsxRuntimeExports.jsx(Item, { name: name }, `${name || 'sep'}-${i}`))) }));
});
EditorMenu.displayName = 'EditorMenu';
const Item = require$$0.memo(({ name }) => {
    switch (name) {
        case 'bold':
            return jsxRuntimeExports.jsx(Bold, {});
        case 'italic':
            return jsxRuntimeExports.jsx(Italic, {});
        case 'underline':
            return jsxRuntimeExports.jsx(Underline, {});
        case 'strike':
            return jsxRuntimeExports.jsx(Strike, {});
        case 'h1':
            return jsxRuntimeExports.jsx(Heading, { level: 1 });
        case 'h2':
            return jsxRuntimeExports.jsx(Heading, { level: 2 });
        case 'h3':
            return jsxRuntimeExports.jsx(Heading, { level: 3 });
        case 'h4':
            return jsxRuntimeExports.jsx(Heading, { level: 4 });
        case 'h5':
            return jsxRuntimeExports.jsx(Heading, { level: 5 });
        case 'h6':
            return jsxRuntimeExports.jsx(Heading, { level: 6 });
        case 'link':
            return jsxRuntimeExports.jsx(Link, {});
        case 'image':
            return jsxRuntimeExports.jsx(Image, {});
        case 'file':
            return jsxRuntimeExports.jsx(File$1, {});
        case 'mention':
            return jsxRuntimeExports.jsx(Mention, {});
        case 'bullet-list':
            return jsxRuntimeExports.jsx(BulletList, {});
        case 'ordered-list':
            return jsxRuntimeExports.jsx(OrderedList, {});
        case 'blockquote':
            return jsxRuntimeExports.jsx(Blockquote, {});
        case 'code-block':
            return jsxRuntimeExports.jsx(CodeBlock, {});
        case 'text-align':
            return jsxRuntimeExports.jsx(TextAlign, {});
        default:
            return jsxRuntimeExports.jsx(Separation, {});
    }
});
Item.displayName = 'EditorMenuItem';

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (!css || typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z$1 = ":root{--f-spinner-width: 36px;--f-spinner-height: 36px;--f-spinner-color-1: rgba(0, 0, 0, 0.1);--f-spinner-color-2: rgba(17, 24, 28, 0.8);--f-spinner-stroke: 2.75}.f-spinner{margin:auto;padding:0;width:var(--f-spinner-width);height:var(--f-spinner-height)}.f-spinner svg{width:100%;height:100%;vertical-align:top;animation:f-spinner-rotate 2s linear infinite}.f-spinner svg *{stroke-width:var(--f-spinner-stroke);fill:none}.f-spinner svg *:first-child{stroke:var(--f-spinner-color-1)}.f-spinner svg *:last-child{stroke:var(--f-spinner-color-2);animation:f-spinner-dash 2s ease-in-out infinite}@keyframes f-spinner-rotate{100%{transform:rotate(360deg)}}@keyframes f-spinner-dash{0%{stroke-dasharray:1,150;stroke-dashoffset:0}50%{stroke-dasharray:90,150;stroke-dashoffset:-35}100%{stroke-dasharray:90,150;stroke-dashoffset:-124}}.f-throwOutUp{animation:var(--f-throw-out-duration, 0.175s) ease-out both f-throwOutUp}.f-throwOutDown{animation:var(--f-throw-out-duration, 0.175s) ease-out both f-throwOutDown}@keyframes f-throwOutUp{to{transform:translate3d(0, calc(var(--f-throw-out-distance, 150px) * -1), 0);opacity:0}}@keyframes f-throwOutDown{to{transform:translate3d(0, var(--f-throw-out-distance, 150px), 0);opacity:0}}.f-zoomInUp{animation:var(--f-transition-duration, 0.2s) ease .1s both f-zoomInUp}.f-zoomOutDown{animation:var(--f-transition-duration, 0.2s) ease both f-zoomOutDown}@keyframes f-zoomInUp{from{transform:scale(0.975) translate3d(0, 16px, 0);opacity:0}to{transform:scale(1) translate3d(0, 0, 0);opacity:1}}@keyframes f-zoomOutDown{to{transform:scale(0.975) translate3d(0, 16px, 0);opacity:0}}.f-fadeIn{animation:var(--f-transition-duration, 0.2s) var(--f-transition-easing, ease) var(--f-transition-delay, 0s) both f-fadeIn;z-index:2}.f-fadeOut{animation:var(--f-transition-duration, 0.2s) var(--f-transition-easing, ease) var(--f-transition-delay, 0s) both f-fadeOut;z-index:1}@keyframes f-fadeIn{0%{opacity:0}100%{opacity:1}}@keyframes f-fadeOut{100%{opacity:0}}.f-fadeFastIn{animation:var(--f-transition-duration, 0.2s) ease-out both f-fadeFastIn;z-index:2}.f-fadeFastOut{animation:var(--f-transition-duration, 0.1s) ease-out both f-fadeFastOut;z-index:2}@keyframes f-fadeFastIn{0%{opacity:.75}100%{opacity:1}}@keyframes f-fadeFastOut{100%{opacity:0}}.f-fadeSlowIn{animation:var(--f-transition-duration, 0.5s) ease both f-fadeSlowIn;z-index:2}.f-fadeSlowOut{animation:var(--f-transition-duration, 0.5s) ease both f-fadeSlowOut;z-index:1}@keyframes f-fadeSlowIn{0%{opacity:0}100%{opacity:1}}@keyframes f-fadeSlowOut{100%{opacity:0}}.f-crossfadeIn{animation:var(--f-transition-duration, 0.2s) ease-out both f-crossfadeIn;z-index:2}.f-crossfadeOut{animation:calc(var(--f-transition-duration, 0.2s)*.5) linear .1s both f-crossfadeOut;z-index:1}@keyframes f-crossfadeIn{0%{opacity:0}100%{opacity:1}}@keyframes f-crossfadeOut{100%{opacity:0}}.f-slideIn.from-next{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-slideInNext}.f-slideIn.from-prev{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-slideInPrev}.f-slideOut.to-next{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-slideOutNext}.f-slideOut.to-prev{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-slideOutPrev}@keyframes f-slideInPrev{0%{transform:translateX(100%)}100%{transform:translate3d(0, 0, 0)}}@keyframes f-slideInNext{0%{transform:translateX(-100%)}100%{transform:translate3d(0, 0, 0)}}@keyframes f-slideOutNext{100%{transform:translateX(-100%)}}@keyframes f-slideOutPrev{100%{transform:translateX(100%)}}.f-classicIn.from-next{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-classicInNext;z-index:2}.f-classicIn.from-prev{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-classicInPrev;z-index:2}.f-classicOut.to-next{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-classicOutNext;z-index:1}.f-classicOut.to-prev{animation:var(--f-transition-duration, 0.85s) cubic-bezier(0.16, 1, 0.3, 1) f-classicOutPrev;z-index:1}@keyframes f-classicInNext{0%{transform:translateX(-75px);opacity:0}100%{transform:translate3d(0, 0, 0);opacity:1}}@keyframes f-classicInPrev{0%{transform:translateX(75px);opacity:0}100%{transform:translate3d(0, 0, 0);opacity:1}}@keyframes f-classicOutNext{100%{transform:translateX(-75px);opacity:0}}@keyframes f-classicOutPrev{100%{transform:translateX(75px);opacity:0}}:root{--f-button-width: 40px;--f-button-height: 40px;--f-button-border: 0;--f-button-border-radius: 0;--f-button-color: #374151;--f-button-bg: #f8f8f8;--f-button-hover-bg: #e0e0e0;--f-button-active-bg: #d0d0d0;--f-button-shadow: none;--f-button-transition: all 0.15s ease;--f-button-transform: none;--f-button-svg-width: 20px;--f-button-svg-height: 20px;--f-button-svg-stroke-width: 1.5;--f-button-svg-fill: none;--f-button-svg-filter: none;--f-button-svg-disabled-opacity: 0.65}.f-button{display:flex;justify-content:center;align-items:center;box-sizing:content-box;position:relative;margin:0;padding:0;width:var(--f-button-width);height:var(--f-button-height);border:var(--f-button-border);border-radius:var(--f-button-border-radius);color:var(--f-button-color);background:var(--f-button-bg);box-shadow:var(--f-button-shadow);pointer-events:all;cursor:pointer;transition:var(--f-button-transition)}@media(hover: hover){.f-button:hover:not([disabled]){color:var(--f-button-hover-color);background-color:var(--f-button-hover-bg)}}.f-button:active:not([disabled]){background-color:var(--f-button-active-bg)}.f-button:focus:not(:focus-visible){outline:none}.f-button:focus-visible{outline:none;box-shadow:inset 0 0 0 var(--f-button-outline, 2px) var(--f-button-outline-color, var(--f-button-color))}.f-button svg{width:var(--f-button-svg-width);height:var(--f-button-svg-height);fill:var(--f-button-svg-fill);stroke:currentColor;stroke-width:var(--f-button-svg-stroke-width);stroke-linecap:round;stroke-linejoin:round;transition:opacity .15s ease;transform:var(--f-button-transform);filter:var(--f-button-svg-filter);pointer-events:none}.f-button[disabled]{cursor:default}.f-button[disabled] svg{opacity:var(--f-button-svg-disabled-opacity)}.f-carousel__nav .f-button.is-prev,.f-carousel__nav .f-button.is-next,.fancybox__nav .f-button.is-prev,.fancybox__nav .f-button.is-next{position:absolute;z-index:1}.is-horizontal .f-carousel__nav .f-button.is-prev,.is-horizontal .f-carousel__nav .f-button.is-next,.is-horizontal .fancybox__nav .f-button.is-prev,.is-horizontal .fancybox__nav .f-button.is-next{top:50%;transform:translateY(-50%)}.is-horizontal .f-carousel__nav .f-button.is-prev,.is-horizontal .fancybox__nav .f-button.is-prev{left:var(--f-button-prev-pos)}.is-horizontal .f-carousel__nav .f-button.is-next,.is-horizontal .fancybox__nav .f-button.is-next{right:var(--f-button-next-pos)}.is-horizontal.is-rtl .f-carousel__nav .f-button.is-prev,.is-horizontal.is-rtl .fancybox__nav .f-button.is-prev{left:auto;right:var(--f-button-next-pos)}.is-horizontal.is-rtl .f-carousel__nav .f-button.is-next,.is-horizontal.is-rtl .fancybox__nav .f-button.is-next{right:auto;left:var(--f-button-prev-pos)}.is-vertical .f-carousel__nav .f-button.is-prev,.is-vertical .f-carousel__nav .f-button.is-next,.is-vertical .fancybox__nav .f-button.is-prev,.is-vertical .fancybox__nav .f-button.is-next{top:auto;left:50%;transform:translateX(-50%)}.is-vertical .f-carousel__nav .f-button.is-prev,.is-vertical .fancybox__nav .f-button.is-prev{top:var(--f-button-next-pos)}.is-vertical .f-carousel__nav .f-button.is-next,.is-vertical .fancybox__nav .f-button.is-next{bottom:var(--f-button-next-pos)}.is-vertical .f-carousel__nav .f-button.is-prev svg,.is-vertical .f-carousel__nav .f-button.is-next svg,.is-vertical .fancybox__nav .f-button.is-prev svg,.is-vertical .fancybox__nav .f-button.is-next svg{transform:rotate(90deg)}.f-carousel__nav .f-button:disabled,.fancybox__nav .f-button:disabled{pointer-events:none}html.with-fancybox{width:auto;overflow:visible;scroll-behavior:auto}html.with-fancybox body{touch-action:none}html.with-fancybox body.hide-scrollbar{width:auto;margin-right:calc(var(--fancybox-body-margin, 0px) + var(--fancybox-scrollbar-compensate, 0px));overflow:hidden !important;overscroll-behavior-y:none}.fancybox__container{--fancybox-color: #dbdbdb;--fancybox-hover-color: #fff;--fancybox-bg: rgba(24, 24, 27, 0.98);--fancybox-slide-gap: 10px;--f-spinner-width: 50px;--f-spinner-height: 50px;--f-spinner-color-1: rgba(255, 255, 255, 0.1);--f-spinner-color-2: #bbb;--f-spinner-stroke: 3.65;position:fixed;top:0;left:0;bottom:0;right:0;direction:ltr;display:flex;flex-direction:column;box-sizing:border-box;margin:0;padding:0;color:#f8f8f8;-webkit-tap-highlight-color:rgba(0,0,0,0);overflow:visible;z-index:var(--fancybox-zIndex, 1050);outline:none;transform-origin:top left;-webkit-text-size-adjust:100%;-moz-text-size-adjust:none;-ms-text-size-adjust:100%;text-size-adjust:100%;overscroll-behavior-y:contain}.fancybox__container *,.fancybox__container *::before,.fancybox__container *::after{box-sizing:inherit}.fancybox__container::backdrop{background-color:rgba(0,0,0,0)}.fancybox__backdrop{position:fixed;top:0;left:0;bottom:0;right:0;z-index:-1;background:var(--fancybox-bg);opacity:var(--fancybox-opacity, 1);will-change:opacity}.fancybox__carousel{position:relative;box-sizing:border-box;flex:1;min-height:0;z-index:10;overflow-y:visible;overflow-x:clip}.fancybox__viewport{width:100%;height:100%}.fancybox__viewport.is-draggable{cursor:move;cursor:grab}.fancybox__viewport.is-dragging{cursor:move;cursor:grabbing}.fancybox__track{display:flex;margin:0 auto;height:100%}.fancybox__slide{flex:0 0 auto;position:relative;display:flex;flex-direction:column;align-items:center;width:100%;height:100%;margin:0 var(--fancybox-slide-gap) 0 0;padding:4px;overflow:auto;overscroll-behavior:contain;transform:translate3d(0, 0, 0);backface-visibility:hidden}.fancybox__container:not(.is-compact) .fancybox__slide.has-close-btn{padding-top:40px}.fancybox__slide.has-iframe,.fancybox__slide.has-video,.fancybox__slide.has-html5video{overflow:hidden}.fancybox__slide.has-image{overflow:hidden}.fancybox__slide.has-image.is-animating,.fancybox__slide.has-image.is-selected{overflow:visible}.fancybox__slide::before,.fancybox__slide::after{content:\"\";flex:0 0 0;margin:auto}.fancybox__backdrop:empty,.fancybox__viewport:empty,.fancybox__track:empty,.fancybox__slide:empty{display:block}.fancybox__content{align-self:center;display:flex;flex-direction:column;position:relative;margin:0;padding:2rem;max-width:100%;color:var(--fancybox-content-color, #374151);background:var(--fancybox-content-bg, #fff);cursor:default;border-radius:0;z-index:20}.is-loading .fancybox__content{opacity:0}.is-draggable .fancybox__content{cursor:move;cursor:grab}.can-zoom_in .fancybox__content{cursor:zoom-in}.can-zoom_out .fancybox__content{cursor:zoom-out}.is-dragging .fancybox__content{cursor:move;cursor:grabbing}.fancybox__content [data-selectable],.fancybox__content [contenteditable]{cursor:auto}.fancybox__slide.has-image>.fancybox__content{padding:0;background:rgba(0,0,0,0);min-height:1px;background-repeat:no-repeat;background-size:contain;background-position:center center;transition:none;transform:translate3d(0, 0, 0);backface-visibility:hidden}.fancybox__slide.has-image>.fancybox__content>picture>img{width:100%;height:auto;max-height:100%}.is-animating .fancybox__content,.is-dragging .fancybox__content{will-change:transform,width,height}.fancybox-image{margin:auto;display:block;width:100%;height:100%;min-height:0;object-fit:contain;user-select:none;filter:blur(0px)}.fancybox__caption{align-self:center;max-width:100%;flex-shrink:0;margin:0;padding:14px 0 4px 0;overflow-wrap:anywhere;line-height:1.375;color:var(--fancybox-color, currentColor);opacity:var(--fancybox-opacity, 1);cursor:auto;visibility:visible}.is-loading .fancybox__caption,.is-closing .fancybox__caption{opacity:0;visibility:hidden}.is-compact .fancybox__caption{padding-bottom:0}.f-button.is-close-btn{--f-button-svg-stroke-width: 2;position:absolute;top:0;right:8px;z-index:40}.fancybox__content>.f-button.is-close-btn{--f-button-width: 34px;--f-button-height: 34px;--f-button-border-radius: 4px;--f-button-color: var(--fancybox-color, #fff);--f-button-hover-color: var(--fancybox-color, #fff);--f-button-bg: transparent;--f-button-hover-bg: transparent;--f-button-active-bg: transparent;--f-button-svg-width: 22px;--f-button-svg-height: 22px;position:absolute;top:-38px;right:0;opacity:.75}.is-loading .fancybox__content>.f-button.is-close-btn{visibility:hidden}.is-zooming-out .fancybox__content>.f-button.is-close-btn{visibility:hidden}.fancybox__content>.f-button.is-close-btn:hover{opacity:1}.fancybox__footer{padding:0;margin:0;position:relative}.fancybox__footer .fancybox__caption{width:100%;padding:24px;opacity:var(--fancybox-opacity, 1);transition:all .25s ease}.is-compact .fancybox__footer{position:absolute;bottom:0;left:0;right:0;z-index:20;background:rgba(24,24,27,.5)}.is-compact .fancybox__footer .fancybox__caption{padding:12px}.is-compact .fancybox__content>.f-button.is-close-btn{--f-button-border-radius: 50%;--f-button-color: #fff;--f-button-hover-color: #fff;--f-button-outline-color: #000;--f-button-bg: rgba(0, 0, 0, 0.6);--f-button-active-bg: rgba(0, 0, 0, 0.6);--f-button-hover-bg: rgba(0, 0, 0, 0.6);--f-button-svg-width: 18px;--f-button-svg-height: 18px;--f-button-svg-filter: none;top:5px;right:5px}.fancybox__nav{--f-button-width: 50px;--f-button-height: 50px;--f-button-border: 0;--f-button-border-radius: 50%;--f-button-color: var(--fancybox-color);--f-button-hover-color: var(--fancybox-hover-color);--f-button-bg: transparent;--f-button-hover-bg: rgba(24, 24, 27, 0.3);--f-button-active-bg: rgba(24, 24, 27, 0.5);--f-button-shadow: none;--f-button-transition: all 0.15s ease;--f-button-transform: none;--f-button-svg-width: 26px;--f-button-svg-height: 26px;--f-button-svg-stroke-width: 2.5;--f-button-svg-fill: none;--f-button-svg-filter: drop-shadow(1px 1px 1px rgba(24, 24, 27, 0.5));--f-button-svg-disabled-opacity: 0.65;--f-button-next-pos: 1rem;--f-button-prev-pos: 1rem;opacity:var(--fancybox-opacity, 1)}.fancybox__nav .f-button:before{position:absolute;content:\"\";top:-30px;right:-20px;left:-20px;bottom:-30px;z-index:1}.is-idle .fancybox__nav{animation:.15s ease-out both f-fadeOut}.is-idle.is-compact .fancybox__footer{pointer-events:none;animation:.15s ease-out both f-fadeOut}.fancybox__slide>.f-spinner{position:absolute;top:50%;left:50%;margin:var(--f-spinner-top, calc(var(--f-spinner-width) * -0.5)) 0 0 var(--f-spinner-left, calc(var(--f-spinner-height) * -0.5));z-index:30;cursor:pointer}.fancybox-protected{position:absolute;top:0;left:0;right:0;bottom:0;z-index:40;user-select:none}.fancybox-ghost{position:absolute;top:0;left:0;width:100%;height:100%;min-height:0;object-fit:contain;z-index:40;user-select:none;pointer-events:none}.fancybox-focus-guard{outline:none;opacity:0;position:fixed;pointer-events:none}.fancybox__container:not([aria-hidden]){opacity:0}.fancybox__container.is-animated[aria-hidden=false]>*:not(.fancybox__backdrop,.fancybox__carousel),.fancybox__container.is-animated[aria-hidden=false] .fancybox__carousel>*:not(.fancybox__viewport),.fancybox__container.is-animated[aria-hidden=false] .fancybox__slide>*:not(.fancybox__content){animation:var(--f-interface-enter-duration, 0.25s) ease .1s backwards f-fadeIn}.fancybox__container.is-animated[aria-hidden=false] .fancybox__backdrop{animation:var(--f-backdrop-enter-duration, 0.35s) ease backwards f-fadeIn}.fancybox__container.is-animated[aria-hidden=true]>*:not(.fancybox__backdrop,.fancybox__carousel),.fancybox__container.is-animated[aria-hidden=true] .fancybox__carousel>*:not(.fancybox__viewport),.fancybox__container.is-animated[aria-hidden=true] .fancybox__slide>*:not(.fancybox__content){animation:var(--f-interface-exit-duration, 0.15s) ease forwards f-fadeOut}.fancybox__container.is-animated[aria-hidden=true] .fancybox__backdrop{animation:var(--f-backdrop-exit-duration, 0.35s) ease forwards f-fadeOut}.has-iframe .fancybox__content,.has-map .fancybox__content,.has-pdf .fancybox__content,.has-youtube .fancybox__content,.has-vimeo .fancybox__content,.has-html5video .fancybox__content{max-width:100%;flex-shrink:1;min-height:1px;overflow:visible}.has-iframe .fancybox__content,.has-map .fancybox__content,.has-pdf .fancybox__content{width:calc(100% - 120px);height:90%}.fancybox__container.is-compact .has-iframe .fancybox__content,.fancybox__container.is-compact .has-map .fancybox__content,.fancybox__container.is-compact .has-pdf .fancybox__content{width:100%;height:100%}.has-youtube .fancybox__content,.has-vimeo .fancybox__content,.has-html5video .fancybox__content{width:960px;height:540px;max-width:100%;max-height:100%}.has-map .fancybox__content,.has-pdf .fancybox__content,.has-youtube .fancybox__content,.has-vimeo .fancybox__content,.has-html5video .fancybox__content{padding:0;background:rgba(24,24,27,.9);color:#fff}.has-map .fancybox__content{background:#e5e3df}.fancybox__html5video,.fancybox__iframe{border:0;display:block;height:100%;width:100%;background:rgba(0,0,0,0)}.fancybox-placeholder{border:0 !important;clip:rect(1px, 1px, 1px, 1px) !important;-webkit-clip-path:inset(50%) !important;clip-path:inset(50%) !important;height:1px !important;margin:-1px !important;overflow:hidden !important;padding:0 !important;position:absolute !important;width:1px !important;white-space:nowrap !important}.f-carousel__thumbs{--f-thumb-width: 96px;--f-thumb-height: 72px;--f-thumb-outline: 0;--f-thumb-outline-color: #5eb0ef;--f-thumb-opacity: 1;--f-thumb-hover-opacity: 1;--f-thumb-selected-opacity: 1;--f-thumb-border-radius: 2px;--f-thumb-offset: 0px;--f-button-next-pos: 0;--f-button-prev-pos: 0}.f-carousel__thumbs.is-classic{--f-thumb-gap: 8px;--f-thumb-opacity: 0.5;--f-thumb-hover-opacity: 1;--f-thumb-selected-opacity: 1}.f-carousel__thumbs.is-modern{--f-thumb-gap: 4px;--f-thumb-extra-gap: 16px;--f-thumb-clip-width: 46px}.f-thumbs{position:relative;flex:0 0 auto;margin:0;overflow:hidden;-webkit-tap-highlight-color:rgba(0,0,0,0);user-select:none;perspective:1000px;transform:translateZ(0)}.f-thumbs .f-spinner{position:absolute;top:0;left:0;width:100%;height:100%;border-radius:2px;background-image:linear-gradient(#ebeff2, #e2e8f0);z-index:-1}.f-thumbs .f-spinner svg{display:none}.f-thumbs.is-vertical{height:100%}.f-thumbs__viewport{width:100%;height:auto;overflow:hidden;transform:translate3d(0, 0, 0)}.f-thumbs__track{display:flex}.f-thumbs__slide{position:relative;flex:0 0 auto;box-sizing:content-box;display:flex;align-items:center;justify-content:center;padding:0;margin:0;width:var(--f-thumb-width);height:var(--f-thumb-height);overflow:visible;cursor:pointer}.f-thumbs__slide.is-loading img{opacity:0}.is-classic .f-thumbs__viewport{height:100%}.is-modern .f-thumbs__track{width:max-content}.is-modern .f-thumbs__track::before{content:\"\";position:absolute;top:0;bottom:0;left:calc((var(--f-thumb-clip-width, 0))*-0.5);width:calc(var(--width, 0)*1px + var(--f-thumb-clip-width, 0));cursor:pointer}.is-modern .f-thumbs__slide{width:var(--f-thumb-clip-width);transform:translate3d(calc(var(--shift, 0) * -1px), 0, 0);transition:none;pointer-events:none}.is-modern.is-resting .f-thumbs__slide{transition:transform .33s ease}.is-modern.is-resting .f-thumbs__slide__button{transition:clip-path .33s ease}.is-using-tab .is-modern .f-thumbs__slide:focus-within{filter:drop-shadow(-1px 0px 0px var(--f-thumb-outline-color)) drop-shadow(2px 0px 0px var(--f-thumb-outline-color)) drop-shadow(0px -1px 0px var(--f-thumb-outline-color)) drop-shadow(0px 2px 0px var(--f-thumb-outline-color))}.f-thumbs__slide__button{appearance:none;width:var(--f-thumb-width);height:100%;margin:0 -100% 0 -100%;padding:0;border:0;position:relative;border-radius:var(--f-thumb-border-radius);overflow:hidden;background:rgba(0,0,0,0);outline:none;cursor:pointer;pointer-events:auto;touch-action:manipulation;opacity:var(--f-thumb-opacity);transition:opacity .2s ease}.f-thumbs__slide__button:hover{opacity:var(--f-thumb-hover-opacity)}.f-thumbs__slide__button:focus:not(:focus-visible){outline:none}.f-thumbs__slide__button:focus-visible{outline:none;opacity:var(--f-thumb-selected-opacity)}.is-modern .f-thumbs__slide__button{--clip-path: inset( 0 calc( ((var(--f-thumb-width, 0) - var(--f-thumb-clip-width, 0))) * (1 - var(--progress, 0)) * 0.5 ) round var(--f-thumb-border-radius, 0) );clip-path:var(--clip-path)}.is-classic .is-nav-selected .f-thumbs__slide__button{opacity:var(--f-thumb-selected-opacity)}.is-classic .is-nav-selected .f-thumbs__slide__button::after{content:\"\";position:absolute;top:0;left:0;right:0;height:auto;bottom:0;border:var(--f-thumb-outline, 0) solid var(--f-thumb-outline-color, transparent);border-radius:var(--f-thumb-border-radius);animation:f-fadeIn .2s ease-out;z-index:10}.f-thumbs__slide__img{overflow:hidden;position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;padding:var(--f-thumb-offset);box-sizing:border-box;pointer-events:none;object-fit:cover;border-radius:var(--f-thumb-border-radius)}.f-thumbs.is-horizontal .f-thumbs__track{padding:8px 0 12px 0}.f-thumbs.is-horizontal .f-thumbs__slide{margin:0 var(--f-thumb-gap) 0 0}.f-thumbs.is-vertical .f-thumbs__track{flex-wrap:wrap;padding:0 8px}.f-thumbs.is-vertical .f-thumbs__slide{margin:0 0 var(--f-thumb-gap) 0}.fancybox__thumbs{--f-thumb-width: 96px;--f-thumb-height: 72px;--f-thumb-border-radius: 2px;--f-thumb-outline: 2px;--f-thumb-outline-color: #ededed;position:relative;opacity:var(--fancybox-opacity, 1);transition:max-height .35s cubic-bezier(0.23, 1, 0.32, 1)}.fancybox__thumbs.is-classic{--f-thumb-gap: 8px;--f-thumb-opacity: 0.5;--f-thumb-hover-opacity: 1}.fancybox__thumbs.is-classic .f-spinner{background-image:linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))}.fancybox__thumbs.is-modern{--f-thumb-gap: 4px;--f-thumb-extra-gap: 16px;--f-thumb-clip-width: 46px;--f-thumb-opacity: 1;--f-thumb-hover-opacity: 1}.fancybox__thumbs.is-modern .f-spinner{background-image:linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))}.fancybox__thumbs.is-horizontal{padding:0 var(--f-thumb-gap)}.fancybox__thumbs.is-vertical{padding:var(--f-thumb-gap) 0}.is-compact .fancybox__thumbs{--f-thumb-width: 64px;--f-thumb-clip-width: 32px;--f-thumb-height: 48px;--f-thumb-extra-gap: 10px}.fancybox__thumbs.is-masked{max-height:0px !important}.is-closing .fancybox__thumbs{transition:none !important}.fancybox__toolbar{--f-progress-color: var(--fancybox-color, rgba(255, 255, 255, 0.94));--f-button-width: 46px;--f-button-height: 46px;--f-button-color: var(--fancybox-color);--f-button-hover-color: var(--fancybox-hover-color);--f-button-bg: rgba(24, 24, 27, 0.65);--f-button-hover-bg: rgba(70, 70, 73, 0.65);--f-button-active-bg: rgba(90, 90, 93, 0.65);--f-button-border-radius: 0;--f-button-svg-width: 24px;--f-button-svg-height: 24px;--f-button-svg-stroke-width: 1.5;--f-button-svg-filter: drop-shadow(1px 1px 1px rgba(24, 24, 27, 0.15));--f-button-svg-fill: none;--f-button-svg-disabled-opacity: 0.65;display:flex;flex-direction:row;justify-content:space-between;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI Adjusted\",\"Segoe UI\",\"Liberation Sans\",sans-serif;color:var(--fancybox-color, currentColor);opacity:var(--fancybox-opacity, 1);text-shadow:var(--fancybox-toolbar-text-shadow, 1px 1px 1px rgba(0, 0, 0, 0.5));pointer-events:none;z-index:20}.fancybox__toolbar :focus-visible{z-index:1}.fancybox__toolbar.is-absolute,.is-compact .fancybox__toolbar{position:absolute;top:0;left:0;right:0}.is-idle .fancybox__toolbar{pointer-events:none;animation:.15s ease-out both f-fadeOut}.fancybox__toolbar__column{display:flex;flex-direction:row;flex-wrap:wrap;align-content:flex-start}.fancybox__toolbar__column.is-left,.fancybox__toolbar__column.is-right{flex-grow:1;flex-basis:0}.fancybox__toolbar__column.is-right{display:flex;justify-content:flex-end;flex-wrap:nowrap}.fancybox__infobar{padding:0 5px;line-height:var(--f-button-height);text-align:center;font-size:17px;font-variant-numeric:tabular-nums;-webkit-font-smoothing:subpixel-antialiased;cursor:default;user-select:none}.fancybox__infobar span{padding:0 5px}.fancybox__infobar:not(:first-child):not(:last-child){background:var(--f-button-bg)}[data-fancybox-toggle-slideshow]{position:relative}[data-fancybox-toggle-slideshow] .f-progress{height:100%;opacity:.3}[data-fancybox-toggle-slideshow] svg g:first-child{display:flex}[data-fancybox-toggle-slideshow] svg g:last-child{display:none}.has-slideshow [data-fancybox-toggle-slideshow] svg g:first-child{display:none}.has-slideshow [data-fancybox-toggle-slideshow] svg g:last-child{display:flex}[data-fancybox-toggle-fullscreen] svg g:first-child{display:flex}[data-fancybox-toggle-fullscreen] svg g:last-child{display:none}:fullscreen [data-fancybox-toggle-fullscreen] svg g:first-child{display:none}:fullscreen [data-fancybox-toggle-fullscreen] svg g:last-child{display:flex}.f-progress{position:absolute;top:0;left:0;right:0;height:3px;transform:scaleX(0);transform-origin:0;transition-property:transform;transition-timing-function:linear;background:var(--f-progress-color, var(--f-carousel-theme-color, #0091ff));z-index:30;user-select:none;pointer-events:none}";
styleInject(css_248z$1);

const EditorContent = require$$0.memo(({ onFocus, onBlur, }) => {
    const { editor, configRef } = useEditorData();
    const handleClick = require$$0.useCallback((e) => {
        const trigger = configRef.current.trigger;
        if (trigger && !trigger(e)) {
            return;
        }
        const target = e.target;
        if (!(target instanceof Element)) {
            return;
        }
        const img = target.closest('img');
        if (!img || !e.currentTarget.contains(img)) {
            return;
        }
        const anchor = img.closest('a');
        if ((anchor && e.currentTarget.contains(anchor)) ||
            img.closest('.editor-image-loading')) {
            return;
        }
        const src = img.currentSrc || img.getAttribute('src') || img.src;
        if (!src) {
            return;
        }
        e.preventDefault();
        e.stopPropagation();
        ui.Fancybox.show([
            {
                src,
                type: 'image',
            },
        ], {
            on: {
                close: () => {
                    if (document.activeElement instanceof HTMLElement) {
                        document.activeElement.blur();
                    }
                },
            },
        });
    }, [configRef]);
    return (jsxRuntimeExports.jsx(react.EditorContent, { editor: editor, className: "editor-content", onClick: handleClick, onFocus: onFocus, onBlur: onBlur }));
});
EditorContent.displayName = 'EditorContent';

const DEFAULT_PLACEHOLDER = 'Enter content...';
const DEFAULT_MENUBAR = [
    'bold',
    'italic',
    'underline',
    'strike',
    'bullet-list',
    'ordered-list',
    'text-align',
];
const HEADING_ITEMS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const Editor = require$$0.memo(({ config, value, onChange, onFocus, onBlur }) => {
    var _a, _b;
    const mergedConfig = Object.assign(Object.assign({}, config), { placeholder: (_a = config === null || config === void 0 ? void 0 : config.placeholder) !== null && _a !== void 0 ? _a : DEFAULT_PLACEHOLDER, menubar: (_b = config === null || config === void 0 ? void 0 : config.menubar) !== null && _b !== void 0 ? _b : DEFAULT_MENUBAR });
    const isReadOnly = mergedConfig.readOnly === true;
    const menubarKey = mergedConfig.menubar.join(',');
    // Keep latest config & callbacks in refs so TipTap handlers never capture stale closures
    // and consumers passing inline config/onChange objects do not trigger editor churn.
    const configRef = require$$0.useRef(mergedConfig);
    configRef.current = mergedConfig;
    const onChangeRef = require$$0.useRef(onChange);
    onChangeRef.current = onChange;
    const editorRef = require$$0.useRef(null);
    const lastEmittedHtmlRef = require$$0.useRef(null);
    const stableMenubar = require$$0.useMemo(() => mergedConfig.menubar, 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [menubarKey]);
    const extensions = require$$0.useMemo(() => {
        const menubarSet = new Set(stableMenubar);
        const list = [
            Document,
            Paragraph,
            Text,
            Placeholder.configure({
                placeholder: mergedConfig.placeholder,
            }),
        ];
        if (menubarSet.has('bold')) {
            list.push(Bold$1);
        }
        if (menubarSet.has('italic')) {
            list.push(Italic$1);
        }
        if (menubarSet.has('underline')) {
            list.push(Underline$1);
        }
        if (menubarSet.has('strike')) {
            list.push(Strike$1);
        }
        if (menubarSet.has('link')) {
            list.push(Link$1.configure({
                autolink: true,
                defaultProtocol: 'https',
                protocols: ['http', 'https'],
            }));
        }
        if (menubarSet.has('image')) {
            list.push(Image$1.configure({
                inline: true,
                allowBase64: true,
            }));
        }
        if (menubarSet.has('image') || menubarSet.has('file')) {
            list.push(UploadPlaceholder);
        }
        if (menubarSet.has('mention')) {
            list.push(Mention$1.configure({
                renderHTML({ node, options }) {
                    return [
                        'span',
                        react.mergeAttributes({
                            class: 'mention',
                        }, options.HTMLAttributes),
                        `${options.suggestion.char || '@'}${node.attrs.label}`,
                    ];
                },
                suggestion: {
                    char: '@',
                    items: ({ query }) => {
                        return configRef.current.getSuggestion
                            ? configRef.current.getSuggestion(query)
                            : [];
                    },
                    render() {
                        let component = null;
                        let popup = null;
                        return {
                            onStart(props) {
                                component = new react.ReactRenderer(MentionList, {
                                    props,
                                    editor: props.editor,
                                });
                                if (!props.clientRect) {
                                    return;
                                }
                                popup = tippy('body', {
                                    getReferenceClientRect: props.clientRect,
                                    appendTo: () => document.body,
                                    content: component.element,
                                    showOnCreate: true,
                                    interactive: true,
                                    trigger: 'manual',
                                    placement: 'bottom-start',
                                });
                            },
                            onUpdate(props) {
                                var _a;
                                component === null || component === void 0 ? void 0 : component.updateProps(props);
                                if (!props.clientRect) {
                                    return;
                                }
                                (_a = popup === null || popup === void 0 ? void 0 : popup[0]) === null || _a === void 0 ? void 0 : _a.setProps({
                                    getReferenceClientRect: props.clientRect,
                                });
                            },
                            onKeyDown(props) {
                                var _a, _b, _c;
                                if (props.event.key === 'Escape') {
                                    (_a = popup === null || popup === void 0 ? void 0 : popup[0]) === null || _a === void 0 ? void 0 : _a.hide();
                                    return true;
                                }
                                return (_c = (_b = component === null || component === void 0 ? void 0 : component.ref) === null || _b === void 0 ? void 0 : _b.onKeyDown(props)) !== null && _c !== void 0 ? _c : false;
                            },
                            onExit() {
                                var _a;
                                (_a = popup === null || popup === void 0 ? void 0 : popup[0]) === null || _a === void 0 ? void 0 : _a.destroy();
                                popup = null;
                                component === null || component === void 0 ? void 0 : component.destroy();
                                component = null;
                            },
                        };
                    },
                },
            }));
        }
        if (menubarSet.has('blockquote')) {
            list.push(Blockquote$1);
        }
        if (menubarSet.has('bullet-list') || menubarSet.has('ordered-list')) {
            list.push(ListItem);
        }
        if (menubarSet.has('bullet-list')) {
            list.push(BulletList$1);
        }
        if (menubarSet.has('ordered-list')) {
            list.push(OrderedList$1);
        }
        if (menubarSet.has('code-block')) {
            list.push(CodeBlock$1);
        }
        if (HEADING_ITEMS.some((item) => menubarSet.has(item))) {
            list.push(Heading$1);
        }
        if (menubarSet.has('text-align')) {
            list.push(TextAlign$1.configure({
                types: ['heading', 'paragraph'],
            }));
        }
        return list;
    }, [stableMenubar, mergedConfig.placeholder]);
    const editor = react.useEditor({
        extensions,
        content: value !== null && value !== void 0 ? value : '',
        editable: !isReadOnly,
        shouldRerenderOnTransaction: false,
        editorProps: {
            handlePaste: (_view, event) => {
                const currentEditor = editorRef.current;
                if (!currentEditor ||
                    !currentEditor.isEditable ||
                    !currentEditor.schema.nodes.image) {
                    return false;
                }
                const clipboardData = event.clipboardData;
                if (!clipboardData) {
                    return false;
                }
                const html = clipboardData.getData('text/html');
                const imageFiles = extractImageFiles(clipboardData);
                if (imageFiles.length > 0) {
                    // Preserve rich text/table paste from apps like Word/Excel that also
                    // attach a bitmap image/png preview alongside text/html.
                    if (html && hasNonImageHtmlContent(html)) {
                        return false;
                    }
                    event.preventDefault();
                    void insertImageFiles(currentEditor, imageFiles, configRef.current.uploadImage, { renameFiles: true });
                    return true;
                }
                // Handle HTML snippets containing only inline base64 images when uploadImage is configured.
                if (html && configRef.current.uploadImage) {
                    const dataUrlFiles = extractDataUrlImagesFromHtml(html);
                    if (dataUrlFiles.length > 0) {
                        event.preventDefault();
                        void insertImageFiles(currentEditor, dataUrlFiles, configRef.current.uploadImage, { renameFiles: true });
                        return true;
                    }
                }
                return false;
            },
            handleDrop: (view, event, _slice, moved) => {
                if (moved) {
                    return false;
                }
                const currentEditor = editorRef.current;
                if (!currentEditor || !currentEditor.isEditable) {
                    return false;
                }
                const imageFiles = currentEditor.schema.nodes.image
                    ? extractImageFiles(event.dataTransfer)
                    : [];
                if (imageFiles.length > 0) {
                    event.preventDefault();
                    const coords = view.posAtCoords({
                        left: event.clientX,
                        top: event.clientY,
                    });
                    void insertImageFiles(currentEditor, imageFiles, configRef.current.uploadImage, {
                        insertPos: coords === null || coords === void 0 ? void 0 : coords.pos,
                        renameFiles: false,
                    });
                    return true;
                }
                if (configRef.current.menubar.includes('file') &&
                    configRef.current.uploadFile) {
                    const otherFiles = extractNonImageFiles(event.dataTransfer);
                    if (otherFiles.length > 0) {
                        event.preventDefault();
                        const coords = view.posAtCoords({
                            left: event.clientX,
                            top: event.clientY,
                        });
                        void insertUploadedFiles(currentEditor, otherFiles, configRef.current.uploadFile, { insertPos: coords === null || coords === void 0 ? void 0 : coords.pos });
                        return true;
                    }
                }
                return false;
            },
        },
        onUpdate: ({ editor: currentEditor }) => {
            if (!onChangeRef.current) {
                lastEmittedHtmlRef.current = null;
                return;
            }
            const html = currentEditor.getHTML();
            lastEmittedHtmlRef.current = html;
            onChangeRef.current(html);
        },
    });
    editorRef.current = editor;
    require$$0.useEffect(() => {
        if (editor && editor.isEditable === isReadOnly) {
            editor.setEditable(!isReadOnly, false);
        }
    }, [editor, isReadOnly]);
    require$$0.useEffect(() => {
        if (!editor || value === undefined) {
            return;
        }
        if (value === lastEmittedHtmlRef.current) {
            return;
        }
        if (value === '' && editor.isEmpty) {
            lastEmittedHtmlRef.current = '';
            return;
        }
        const currentHtml = editor.getHTML();
        if (value !== currentHtml) {
            editor.commands.setContent(value, false);
            lastEmittedHtmlRef.current = editor.getHTML();
        }
        else {
            lastEmittedHtmlRef.current = currentHtml;
        }
    }, [editor, value]);
    const store = require$$0.useMemo(() => (editor ? { editor, configRef } : null), [editor]);
    if (!editor || !store) {
        return null;
    }
    return (jsxRuntimeExports.jsx(EditorProvider, { store: store, children: jsxRuntimeExports.jsxs("div", { className: mergedConfig.className
                ? `editor ${mergedConfig.className}`
                : 'editor', children: [jsxRuntimeExports.jsx(EditorContent, { onFocus: onFocus, onBlur: onBlur }), !isReadOnly && jsxRuntimeExports.jsx(EditorMenu, { items: stableMenubar })] }) }));
});
Editor.displayName = 'Editor';

var css_248z = ".app {\r\n  padding: 20px;\r\n}\r\n\r\n.editor {\r\n  background-color: white;\r\n  border: 1px solid #565557;\r\n  box-sizing: border-box;\r\n  border-radius: 6px;\r\n  padding: 0;\r\n  font-size: 14px;\r\n  font-weight: 400;\r\n  position: relative;\r\n  overflow-y: visible;\r\n}\r\n\r\n.editor-content {\r\n  padding: 0;\r\n  display: flex;\r\n  max-height: 250px;\r\n  overflow-y: auto;\r\n}\r\n\r\n.editor-content .ProseMirror {\r\n  padding: 10px;\r\n  outline: none;\r\n  width: 100%;\r\n  min-height: 100px;\r\n  cursor: text;\r\n  line-height: 1.4;\r\n}\r\n\r\n.editor-content .ProseMirror p {\r\n  margin: 0 0 9px 0;\r\n}\r\n\r\n.editor-content .ProseMirror ol p:last-child,\r\n.editor-content .ProseMirror ul p:last-child {\r\n  margin-bottom: 0;\r\n}\r\n\r\n.editor .editor-menu {\r\n  background-color: transparent;\r\n  z-index: 1;\r\n  align-items: center;\r\n  gap: 4px;\r\n  width: auto;\r\n  padding: 6px;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.editor .editor-menu a {\r\n  text-decoration: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  color: black;\r\n  padding: 5px;\r\n  cursor: pointer;\r\n  user-select: none;\r\n  background-color: transparent;\r\n  border-radius: 4px;\r\n}\r\n\r\n.editor .editor-menu a:hover,\r\n.editor .editor-menu a.active {\r\n  background-color: #dfdfdf;\r\n}\r\n\r\n.editor .editor-menu a svg {\r\n  width: 16px;\r\n  height: 16px;\r\n}\r\n\r\n.editor .editor-menu .separation {\r\n  border-left: 1px solid #bdbdbd;\r\n  height: 18px;\r\n  pointer-events: none;\r\n  margin: 0 3px;\r\n}\r\n\r\n.editor .editor-content p.is-editor-empty:first-child::before {\r\n  color: #adb5bd;\r\n  content: attr(data-placeholder);\r\n  float: left;\r\n  height: 0;\r\n  pointer-events: none;\r\n}\r\n\r\n.editor .editor-content .is-uploading p.is-editor-empty:first-child::before {\r\n  content: none;\r\n}\r\n\r\n.editor .editor-content blockquote {\r\n  margin: 0;\r\n  padding: 5px 0 5px 10px;\r\n  border-left: 4px solid #ddd;\r\n}\r\n\r\n.editor .editor-content blockquote p:last-child {\r\n  margin-bottom: 0;\r\n}\r\n\r\n.editor .editor-content pre {\r\n  background: black;\r\n  border-radius: 0.5rem;\r\n  color: white;\r\n  font-family: monospace;\r\n  margin: 0 0 15px 0;\r\n  padding: 0.75rem 1rem;\r\n}\r\n\r\n.editor .editor-content pre code {\r\n  background: none;\r\n  color: inherit;\r\n  font-size: 0.8rem;\r\n  padding: 0;\r\n}\r\n\r\n.editor .editor-content img {\r\n  display: inline-block;\r\n  width: 120px;\r\n  height: 80px;\r\n  object-fit: contain;\r\n  cursor: zoom-in;\r\n  border: 1px solid #8d8d8d;\r\n  border-radius: 5px;\r\n  margin: 5px;\r\n}\r\n\r\n.editor .editor-content a img {\r\n  cursor: default;\r\n}\r\n\r\n.editor .editor-content .editor-image-loading-group {\r\n  display: inline;\r\n  user-select: none;\r\n}\r\n\r\n.editor .editor-content .editor-image-loading {\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 120px;\r\n  height: 80px;\r\n  border: 1px solid #d0d0d0;\r\n  border-radius: 5px;\r\n  margin: 5px;\r\n  overflow: hidden;\r\n  background-color: #f5f5f5;\r\n  vertical-align: middle;\r\n  cursor: wait;\r\n  user-select: none;\r\n}\r\n\r\n.editor .editor-content .editor-image-loading img {\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: contain;\r\n  margin: 0;\r\n  border: 0;\r\n  border-radius: 0;\r\n  opacity: 0.45;\r\n  filter: blur(1px);\r\n  cursor: wait;\r\n  pointer-events: none;\r\n}\r\n\r\n.editor .editor-content .editor-image-spinner {\r\n  position: absolute;\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 2.5px solid rgba(0, 0, 0, 0.15);\r\n  border-top-color: #333;\r\n  border-radius: 50%;\r\n  animation: editor-spin 0.7s linear infinite;\r\n  pointer-events: none;\r\n}\r\n\r\n.editor .editor-content .editor-file-loading-group {\r\n  display: inline;\r\n  user-select: none;\r\n}\r\n\r\n.editor .editor-content .editor-file-loading {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  max-width: 220px;\r\n  padding: 3px 8px;\r\n  margin: 2px 4px;\r\n  border: 1px solid #d0d0d0;\r\n  border-radius: 4px;\r\n  background-color: #f5f5f5;\r\n  color: #555;\r\n  font-size: 13px;\r\n  line-height: 1.4;\r\n  vertical-align: middle;\r\n  cursor: wait;\r\n  user-select: none;\r\n}\r\n\r\n.editor .editor-content .editor-file-spinner {\r\n  flex: none;\r\n  width: 13px;\r\n  height: 13px;\r\n  border: 2px solid rgba(0, 0, 0, 0.15);\r\n  border-top-color: #333;\r\n  border-radius: 50%;\r\n  animation: editor-spin 0.7s linear infinite;\r\n}\r\n\r\n.editor .editor-content .editor-file-loading-name {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.editor .editor-menu a.loading {\r\n  opacity: 0.75;\r\n}\r\n\r\n.editor .editor-menu a .editor-icon-spin {\r\n  animation: editor-spin 0.8s linear infinite;\r\n}\r\n\r\n@keyframes editor-spin {\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\r\n\r\n.editor .editor-content ul,\r\n.editor .editor-content ol {\r\n  display: block;\r\n  padding-left: 20px;\r\n}\r\n\r\n.editor .editor-content ul {\r\n  list-style: disc;\r\n}\r\n\r\n.editor .editor-content ol {\r\n  list-style: decimal;\r\n}\r\n\r\n.editor .editor-content a[href] {\r\n  color: blue;\r\n}\r\n\r\n.editor .editor-content a[href]:hover {\r\n  text-decoration: underline;\r\n  cursor: pointer;\r\n}\r\n\r\n.editor .editor-content .mention {\r\n  background-color: rgba(0, 17, 255, 0.05);\r\n  border-radius: 0.4rem;\r\n  box-decoration-break: clone;\r\n  color: #0011ff;\r\n  padding: 0.1rem 0.3rem;\r\n}\r\n\r\n.editor .editor-content .mention::after {\r\n  content: '\\200B';\r\n}\r\n\r\n.tippy-box .dropdown-suggestion {\r\n  background: white;\r\n  border: 1px solid rgba(61, 37, 20, 0.05);\r\n  border-radius: 0.7rem;\r\n  box-shadow:\r\n    0px 12px 33px 0px rgba(0, 0, 0, 0.06),\r\n    0px 3.618px 9.949px 0px rgba(0, 0, 0, 0.04);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0.1rem;\r\n  overflow: auto;\r\n  padding: 0.4rem;\r\n  position: relative;\r\n}\r\n\r\n.tippy-box .dropdown-suggestion a {\r\n  background-color: transparent;\r\n  display: block;\r\n  padding: 5px;\r\n  border-radius: 5px;\r\n  cursor: pointer;\r\n  user-select: none;\r\n}\r\n\r\n.tippy-box .dropdown-suggestion a:hover,\r\n.tippy-box .dropdown-suggestion a:hover.is-selected {\r\n  background-color: rgba(61, 37, 20, 0.12);\r\n}\r\n\r\n.tippy-box .dropdown-suggestion a.is-selected {\r\n  background-color: rgba(61, 37, 20, 0.08);\r\n}\r\n";
styleInject(css_248z);

exports.Editor = Editor;
