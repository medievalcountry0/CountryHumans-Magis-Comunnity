
import { useEffect, useRef } from "react";
import {
  useEditor,
  EditorContent,
  type JSONContent,
} from "@tiptap/react";
import type { ChangeEvent, ReactNode } from "react";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  ImagePlus,
  Table as TableIcon,
  Minus,
  Undo2,
  Redo2,
} from "lucide-react";

type RichEditorProps = {
  initialContent: JSONContent | null;
  initialText?: string;
  onChange: (content: JSONContent, html: string) => void;
  onUploadImage: (file: File) => Promise<string>;
};

function isHtmlContent(text: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(text);
}

function textToDocument(text: string): JSONContent {
  const paragraphs = text.split(/\n{2,}/).map((part) => ({
    type: "paragraph",
    content: part.split("\n").flatMap((line, index, lines) => {
      const result: JSONContent[] = [];

      if (line) {
        result.push({ type: "text", text: line });
      }

      if (index < lines.length - 1) {
        result.push({ type: "hardBreak" });
      }

      return result;
    }),
  }));

  return {
    type: "doc",
    content: paragraphs.length
      ? paragraphs
      : [{ type: "paragraph" }],
  };
}

export default function RichEditor({
  initialContent,
  initialText = "",
  onChange,
  onUploadImage,
}: RichEditorProps) {
  const fileInput = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({
        inline: false,
        allowBase64: false,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: initialContent ?? (isHtmlContent(initialText) ? initialText : textToDocument(initialText)),
    onUpdate: ({ editor: currentEditor }) => {
      onChange(
        currentEditor.getJSON(),
        currentEditor.getHTML()
      );
    },
    editorProps: {
      attributes: {
        class: "rich-editor-content",
        spellcheck: "true",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;

    const content =
      initialContent ?? (isHtmlContent(initialText) ? initialText : textToDocument(initialText));

    editor.commands.setContent(content, false);
  }, [editor, initialContent, initialText]);

  if (!editor) {
    return (
      <div className="rich-editor-loading">
        Preparando editor...
      </div>
    );
  }

  // Referencia segura para TypeScript dentro de las funciones.
  const activeEditor = editor;

  function addLink() {
    const previousUrl =
      activeEditor.getAttributes("link").href ?? "";

    const url = window.prompt(
      "Ingresá la dirección del enlace:",
      previousUrl
    );

    if (url === null) return;

    if (!url.trim()) {
      activeEditor
        .chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();

      return;
    }

    activeEditor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  }

  async function handleImage(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      window.alert("Seleccioná un archivo de imagen.");
      event.target.value = "";
      return;
    }

    try {
      const url = await onUploadImage(file);

      activeEditor
        .chain()
        .focus()
        .setImage({
          src: url,
          alt: file.name,
        })
        .run();
    } catch {
      window.alert(
        "No se pudo subir la imagen. Intentá nuevamente."
      );
    }

    event.target.value = "";
  }

  function toolbarButton(
    label: string,
    active: boolean,
    action: () => void,
    icon: ReactNode,
    disabled = false
  ) {
    return (
      <button
        key={label}
        type="button"
        title={label}
        aria-label={label}
        className={active ? "active" : ""}
        onClick={action}
        disabled={disabled}
      >
        {icon}
      </button>
    );
  }

  return (
    <div className="rich-editor">
      <div className="rich-toolbar">
        {toolbarButton(
          "Negrita",
          activeEditor.isActive("bold"),
          () => activeEditor.chain().focus().toggleBold().run(),
          <Bold size={17} />
        )}

        {toolbarButton(
          "Cursiva",
          activeEditor.isActive("italic"),
          () => activeEditor.chain().focus().toggleItalic().run(),
          <Italic size={17} />
        )}

        {toolbarButton(
          "Tachado",
          activeEditor.isActive("strike"),
          () => activeEditor.chain().focus().toggleStrike().run(),
          <Strikethrough size={17} />
        )}

        <span className="rich-toolbar-divider" />

        {toolbarButton(
          "Título 2",
          activeEditor.isActive("heading", { level: 2 }),
          () =>
            activeEditor
              .chain()
              .focus()
              .toggleHeading({ level: 2 })
              .run(),
          <Heading2 size={17} />
        )}

        {toolbarButton(
          "Título 3",
          activeEditor.isActive("heading", { level: 3 }),
          () =>
            activeEditor
              .chain()
              .focus()
              .toggleHeading({ level: 3 })
              .run(),
          <Heading3 size={17} />
        )}

        <span className="rich-toolbar-divider" />

        {toolbarButton(
          "Lista",
          activeEditor.isActive("bulletList"),
          () =>
            activeEditor
              .chain()
              .focus()
              .toggleBulletList()
              .run(),
          <List size={17} />
        )}

        {toolbarButton(
          "Lista numerada",
          activeEditor.isActive("orderedList"),
          () =>
            activeEditor
              .chain()
              .focus()
              .toggleOrderedList()
              .run(),
          <ListOrdered size={17} />
        )}

        {toolbarButton(
          "Cita",
          activeEditor.isActive("blockquote"),
          () =>
            activeEditor
              .chain()
              .focus()
              .toggleBlockquote()
              .run(),
          <Quote size={17} />
        )}

        <span className="rich-toolbar-divider" />

        {toolbarButton(
          "Enlace",
          activeEditor.isActive("link"),
          addLink,
          <LinkIcon size={17} />
        )}

        {toolbarButton(
          "Insertar imagen",
          false,
          () => fileInput.current?.click(),
          <ImagePlus size={17} />
        )}

        {toolbarButton(
          "Insertar tabla",
          false,
          () =>
            activeEditor
              .chain()
              .focus()
              .insertTable({
                rows: 3,
                cols: 3,
                withHeaderRow: true,
              })
              .run(),
          <TableIcon size={17} />
        )}

        {toolbarButton(
          "Línea divisoria",
          false,
          () =>
            activeEditor
              .chain()
              .focus()
              .setHorizontalRule()
              .run(),
          <Minus size={17} />
        )}

        <span className="rich-toolbar-divider" />

        {toolbarButton(
          "Deshacer",
          false,
          () => activeEditor.chain().focus().undo().run(),
          <Undo2 size={17} />,
          !activeEditor.can().undo()
        )}

        {toolbarButton(
          "Rehacer",
          false,
          () => activeEditor.chain().focus().redo().run(),
          <Redo2 size={17} />,
          !activeEditor.can().redo()
        )}
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        hidden
        onChange={handleImage}
      />

      <EditorContent editor={activeEditor} />

      <div className="rich-editor-footer">
        Podés combinar texto, encabezados, listas, enlaces,
        tablas e imágenes.
      </div>
    </div>
  );
}
