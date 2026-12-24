import { useMemo, useRef } from "react";
import JoditEditor from "jodit-react";
import { normalizeBody } from "../../lib/richText";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your article…",
}: RichTextEditorProps) {
  const editor = useRef(null);

  const config = useMemo(
    () => ({
      readonly: false,
      height: 520,
      placeholder,
      toolbarAdaptive: true,
      showCharsCounter: false,
      showWordsCounter: true,
      showXPathInStatusbar: false,
      spellcheck: true,

      // Word-style toolbar
      buttons: [
        "undo",
        "redo",
        "|",
        "paragraph",
        "font",
        "fontsize",
        "|",
        "bold",
        "italic",
        "underline",
        "strikethrough",
        "|",
        "brush",
        "|",
        "align",
        "|",
        "ul",
        "ol",
        "outdent",
        "indent",
        "|",
        "link",
        "image",
        "table",
        "hr",
        "|",
        "eraser",
        "copyformat",
        "|",
        "fullsize",
        "source",
      ],

      // Clean up text pasted from Word / Google Docs (keeps lists, bold, tables)
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: "insert_clear_html" as const,
      defaultActionOnPasteFromWord: "insert_clear_html" as const,

      // Images inserted from your computer are embedded in the article
      uploader: { insertImageAsBase64URI: true },
    }),
    [placeholder],
  );

  return (
    <div className="mt-1.5">
      <JoditEditor
        ref={editor}
        value={normalizeBody(value)}
        config={config}
        // onBlur is the recommended way: it saves when you click outside the editor
        onBlur={(html: string) => onChange(html)}
      />
    </div>
  );
}
