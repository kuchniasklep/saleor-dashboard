// @ts-strict-ignore
import { StrikethroughIcon } from "@dashboard/icons/StrikethroughIcon";

import { type ToolConstructable, type ToolSettings } from "@editorjs/editorjs";
import Embed from "@editorjs/embed";
import Header from "@editorjs/header";
import EditorjsList from "@editorjs/list";
import Paragraph from "@editorjs/paragraph";
import Quote from "@editorjs/quote";
import ImageTool from "@editorjs/image";
import Table from "@editorjs/table";
import createGenericInlineTool from "editorjs-inline-tool";
import { storage } from "@dashboard/legacy-sdk/core/storage";

const inlineToolbar = ["link", "bold", "italic", "strikethrough"];

export const tools = (): Record<string, ToolConstructable | ToolSettings> => ({
  embed: Embed,
  header: {
    class: Header,
    config: {
      defaultLevel: 1,
      levels: [1, 2, 3],
    },
    inlineToolbar,
  },
  list: {
    class: EditorjsList,
    inlineToolbar,
  },
  quote: {
    class: Quote,
    inlineToolbar,
  },
  table: {
    // @ts-expect-error Type mismatch between editorjs libraries (@editorjs/table and @editorjs/editorjs)
    class: Table,
    inlineToolbar,
    config: {
      rows: 2,
      cols: 2,
    },
  },
  paragraph: {
    // @ts-expect-error Type mismatch between editorjs libraries (@editorjs/list and @editorjs/editorjs)
    class: Paragraph,
    inlineToolbar,
  },
  strikethrough: createGenericInlineTool({
    sanitize: { s: {} },
    shortcut: "CMD+S",
    tagName: "s",
    toolboxIcon: StrikethroughIcon,
  }),
  image: {
    class: ImageTool,
    config: {
      endpoints: {
        byFile: "https://app-extensions.kuchniasklep.pl/api/editorjs/imagebyfile",
        byUrl: "https://app-extensions.kuchniasklep.pl/api/editorjs/imagebyurl",
      },
      additionalRequestHeaders: {
        Authorization: `Bearer ${storage.getAccessToken()}`,
      },
    },
  },
});