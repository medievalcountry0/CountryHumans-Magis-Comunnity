
import { useEditor, EditorContent, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

type ArticleReaderProps = {
  title: string;
  category?: string | null;
  summary?: string | null;
  content: JSONContent | null;
  body?: string | null;
  onBack: () => void;
};

export default function ArticleReader({
  title,
  category,
  summary,
  content,
  body,
  onBack,
}: ArticleReaderProps) {
  const editor = useEditor({
    editable: false,
    extensions: [
      StarterKit,
      Image,
      Link,
      Table,
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: content ?? body ?? "",
    editorProps: {
      attributes: {
        class: "article-reader",
      },
    },
  });

  return (
    <article className="article-page">
      <button className="secondary-button" onClick={onBack}>
        ← Volver al archivo
      </button>

      <header className="article-header">
        {category && <p className="eyebrow">{category}</p>}
        <h1>{title}</h1>
        {summary && <p className="article-summary">{summary}</p>}
      </header>

      {editor ? (
        <EditorContent editor={editor} />
      ) : (
        <div className="empty-state">Cargando artículo...</div>
      )}
    </article>
  );
}
