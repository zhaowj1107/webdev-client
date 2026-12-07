"use client";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  FaBold,
  FaItalic,
  FaListOl,
  FaListUl,
  FaQuoteRight,
  FaStrikethrough,
  FaUnderline,
} from "react-icons/fa";

function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;
  const button = (active: boolean) =>
    `rounded px-2 py-1 text-sm ${active ? "bg-neutral-300" : "hover:bg-neutral-200"}`;
  const items = [
    { icon: <FaBold />, label: "Bold", active: editor.isActive("bold"), run: () => editor.chain().focus().toggleBold().run() },
    { icon: <FaItalic />, label: "Italic", active: editor.isActive("italic"), run: () => editor.chain().focus().toggleItalic().run() },
    { icon: <FaUnderline />, label: "Underline", active: editor.isActive("underline"), run: () => editor.chain().focus().toggleUnderline().run() },
    { icon: <FaStrikethrough />, label: "Strike", active: editor.isActive("strike"), run: () => editor.chain().focus().toggleStrike().run() },
    { icon: <FaListUl />, label: "Bullet list", active: editor.isActive("bulletList"), run: () => editor.chain().focus().toggleBulletList().run() },
    { icon: <FaListOl />, label: "Numbered list", active: editor.isActive("orderedList"), run: () => editor.chain().focus().toggleOrderedList().run() },
    { icon: <FaQuoteRight />, label: "Quote", active: editor.isActive("blockquote"), run: () => editor.chain().focus().toggleBlockquote().run() },
  ];
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-neutral-300 bg-neutral-50 p-1">
      <select
        aria-label="Paragraph style"
        className="rounded border border-neutral-300 bg-white px-1 py-0.5 text-sm"
        value={
          editor.isActive("heading", { level: 2 })
            ? "h2"
            : editor.isActive("heading", { level: 3 })
              ? "h3"
              : "p"
        }
        onChange={(e) => {
          const value = e.target.value;
          if (value === "p") editor.chain().focus().setParagraph().run();
          else editor.chain().focus().toggleHeading({ level: value === "h2" ? 2 : 3 }).run();
        }}
      >
        <option value="p">Paragraph</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
      </select>
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          title={item.label}
          aria-label={item.label}
          className={button(item.active)}
          onMouseDown={(e) => e.preventDefault()}
          onClick={item.run}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
}

// WYSIWYG editor (TipTap). The value is HTML.
export default function RichTextEditor({
  id,
  value,
  onChange,
}: {
  id?: string;
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "wd-rich-text min-h-[120px] px-3 py-2 focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });
  return (
    <div id={id} className="rounded border border-neutral-300 bg-white">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
