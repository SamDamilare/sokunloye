import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import type { Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Table as TableIcon,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";
import type { ReactNode } from "react";
import { fixBullets, normalizeBody } from "../../lib/richText";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

function ToolButton({
  label,
  onClick,
  active = false,
  disabled = false,
  wide = false,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // keep the text selection while clicking toolbar buttons
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`inline-flex h-8 items-center justify-center rounded-md text-[#334155] transition-colors hover:bg-white disabled:opacity-35 ${
        wide ? "px-2 text-xs font-medium" : "w-8"
      } ${active ? "bg-white text-[#8C1D24] shadow-sm ring-1 ring-[#E6E2DA]" : ""}`}
    >
      {children}
    </button>
  );
}

const Divider = () => (
  <span className="mx-1 h-5 w-px bg-[#E6E2DA]" aria-hidden="true" />
);

function Toolbar({ editor }: { editor: Editor }) {
  const blockValue = editor.isActive("heading", { level: 2 })
    ? "h2"
    : editor.isActive("heading", { level: 3 })
      ? "h3"
      : "p";

  const setBlock = (value: string) => {
    const chain = editor.chain().focus();
    if (value === "p") chain.setParagraph().run();
    else chain.setHeading({ level: value === "h2" ? 2 : 3 }).run();
  };

  const setLink = () => {
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt(
      "Link address (clear it to remove the link)",
      previous ?? "https://",
    );
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  const addImage = () => {
    const src = window.prompt("Image address (https://…)");
    if (src && src.trim())
      editor.chain().focus().setImage({ src: src.trim() }).run();
  };

  // Turns typed "● item" lines (from Word/Docs) into real bullet lists
  const fixBulletLines = () => {
    editor.commands.setContent(fixBullets(editor.getHTML()), true);
  };

  return (
    <div className="sticky top-0 z-10 rounded-t-lg border-b border-[#E6E2DA] bg-[#F4F1EA]">
      <div className="flex flex-wrap items-center gap-0.5 p-1.5">
        <ToolButton
          label="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo2 className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo2 className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <select
          aria-label="Text style"
          value={blockValue}
          onChange={(event) => setBlock(event.target.value)}
          className="h-8 rounded-md border border-[#E6E2DA] bg-white px-2 text-xs text-[#111827] focus:outline-none"
        >
          <option value="p">Normal text</option>
          <option value="h2">Heading</option>
          <option value="h3">Subheading</option>
        </select>

        <Divider />

        <ToolButton
          label="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Align left"
          active={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Align centre"
          active={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Align right"
          active={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Justify"
          active={editor.isActive({ textAlign: "justify" })}
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        >
          <AlignJustify className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Bulleted list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Numbered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Insert link"
          active={editor.isActive("link")}
          onClick={setLink}
        >
          <Link2 className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Insert image" onClick={addImage}>
          <ImageIcon className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Insert table"
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
        >
          <TableIcon className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Horizontal line"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Clear formatting (also removes list wrappers)"
          onClick={() =>
            editor.chain().focus().unsetAllMarks().clearNodes().run()
          }
        >
          <RemoveFormatting className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Turn typed ● lines into real bullets"
          wide
          onClick={fixBulletLines}
        >
          Fix ●
        </ToolButton>
      </div>

      {editor.isActive("table") && (
        <div className="flex flex-wrap items-center gap-0.5 border-t border-[#E6E2DA] p-1.5">
          <span className="px-2 font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
            Table
          </span>
          <ToolButton
            label="Add row below"
            wide
            onClick={() => editor.chain().focus().addRowAfter().run()}
          >
            + Row
          </ToolButton>
          <ToolButton
            label="Delete row"
            wide
            onClick={() => editor.chain().focus().deleteRow().run()}
          >
            − Row
          </ToolButton>
          <ToolButton
            label="Add column after"
            wide
            onClick={() => editor.chain().focus().addColumnAfter().run()}
          >
            + Column
          </ToolButton>
          <ToolButton
            label="Delete column"
            wide
            onClick={() => editor.chain().focus().deleteColumn().run()}
          >
            − Column
          </ToolButton>
          <ToolButton
            label="Delete table"
            wide
            onClick={() => editor.chain().focus().deleteTable().run()}
          >
            Delete table
          </ToolButton>
        </div>
      )}
    </div>
  );
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your article…",
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] } }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: "noopener noreferrer nofollow",
          target: "_blank",
        },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image,
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder }),
    ],
    content: normalizeBody(value),
    editorProps: {
      attributes: {
        class: "rich-content min-h-[360px] px-5 py-4 focus:outline-none",
      },
      // Clean "● item" lines when pasting from Word / Google Docs
      transformPastedHTML: (html) => fixBullets(html),
    },
    onUpdate: ({ editor: current }) => {
      onChange(current.isEmpty ? "" : current.getHTML());
    },
  });

  // When the form is reset or another article is opened, load its content
  useEffect(() => {
    if (!editor) return;
    const next = normalizeBody(value);
    const current = editor.isEmpty ? "" : editor.getHTML();
    if (next !== current) editor.commands.setContent(next, false);
  }, [value, editor]);

  if (!editor) return null;

  const words = editor.getText().trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="mt-1.5 rounded-lg border border-[#E6E2DA] bg-white focus-within:border-[#8C1D24]">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
      <div className="flex justify-end rounded-b-lg border-t border-[#E6E2DA] bg-[#FAF9F6] px-4 py-1.5 font-mono text-[11px] text-[#64748B]">
        {words} {words === 1 ? "word" : "words"}
      </div>
    </div>
  );
}
