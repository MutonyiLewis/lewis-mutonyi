import { useRef, useEffect, useCallback } from 'react';
import {
  FiBold, FiItalic, FiList, FiLink, FiCode,
  FiAlignLeft, FiImage,
} from 'react-icons/fi';
import { MdFormatListNumbered, MdFormatQuote } from 'react-icons/md';
import { BsTypeH1, BsTypeH2, BsTypeH3 } from 'react-icons/bs';

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: number;
}

interface ToolbarBtn {
  icon: React.ReactNode;
  title: string;
  cmd: string;
  arg?: string;
}

const tools: ToolbarBtn[] = [
  { icon: <BsTypeH1 size={14} />, title: 'Heading 1', cmd: 'formatBlock', arg: 'h1' },
  { icon: <BsTypeH2 size={14} />, title: 'Heading 2', cmd: 'formatBlock', arg: 'h2' },
  { icon: <BsTypeH3 size={14} />, title: 'Heading 3', cmd: 'formatBlock', arg: 'h3' },
];

const inline: ToolbarBtn[] = [
  { icon: <FiBold size={13} />, title: 'Bold', cmd: 'bold' },
  { icon: <FiItalic size={13} />, title: 'Italic', cmd: 'italic' },
  { icon: <FiCode size={13} />, title: 'Code', cmd: 'formatBlock', arg: 'pre' },
];

export default function RichEditor({ value, onChange, placeholder = 'Write your thoughts...', minHeight = 320 }: RichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const isInternalChange = useRef(false);

  // Sync external value into editor (only when not user-typing)
  useEffect(() => {
    if (!editorRef.current) return;
    if (editorRef.current.innerHTML === value) return;
    isInternalChange.current = true;
    editorRef.current.innerHTML = value;
    isInternalChange.current = false;
  }, [value]);

  const emit = useCallback(() => {
    if (editorRef.current && !isInternalChange.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const exec = useCallback((cmd: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    emit();
  }, [emit]);

  const insertLink = () => {
    const url = prompt('Enter URL:');
    if (url) exec('createLink', url);
  };

  const insertBlockquote = () => exec('formatBlock', 'blockquote');

  const insertImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        exec('insertHTML', `<img src="${src}" alt="inline image" style="max-width:100%;border-radius:8px;margin:12px 0;" />`);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const btnCls = 'p-1.5 rounded text-gray-400 hover:text-white hover:bg-white/10 transition-all';

  return (
    <div className="border border-white/[0.1] rounded-xl overflow-hidden bg-surface-dark-3 focus-within:border-brand-500/50 transition-colors">
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-3 py-2 border-b border-white/[0.08] flex-wrap">
        {tools.map((t) => (
          <button key={t.title} type="button" title={t.title}
            onClick={() => exec(t.cmd, t.arg)}
            className={btnCls}>
            {t.icon}
          </button>
        ))}
        <div className="w-px h-4 bg-white/10 mx-1" />
        {inline.map((t) => (
          <button key={t.title} type="button" title={t.title}
            onClick={() => exec(t.cmd, t.arg)}
            className={btnCls}>
            {t.icon}
          </button>
        ))}
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button type="button" title="Unordered list"
          onClick={() => exec('insertUnorderedList')} className={btnCls}>
          <FiList size={13} />
        </button>
        <button type="button" title="Ordered list"
          onClick={() => exec('insertOrderedList')} className={btnCls}>
          <MdFormatListNumbered size={14} />
        </button>
        <button type="button" title="Blockquote"
          onClick={insertBlockquote} className={btnCls}>
          <MdFormatQuote size={14} />
        </button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button type="button" title="Insert link" onClick={insertLink} className={btnCls}>
          <FiLink size={13} />
        </button>
        <button type="button" title="Insert image" onClick={insertImage} className={btnCls}>
          <FiImage size={13} />
        </button>
        <button type="button" title="Paragraph"
          onClick={() => exec('formatBlock', 'p')} className={btnCls}>
          <FiAlignLeft size={13} />
        </button>
      </div>

      {/* Editor area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={emit}
        onBlur={emit}
        style={{ minHeight }}
        data-placeholder={placeholder}
        className="p-4 text-gray-200 text-sm leading-relaxed outline-none rich-editor"
      />

      <style>{`
        .rich-editor:empty:before {
          content: attr(data-placeholder);
          color: rgba(255,255,255,0.2);
          pointer-events: none;
        }
        .rich-editor h1 { font-size: 1.8rem; font-weight: 700; margin: 16px 0 8px; color: #fff; }
        .rich-editor h2 { font-size: 1.4rem; font-weight: 600; margin: 14px 0 6px; color: #fff; }
        .rich-editor h3 { font-size: 1.1rem; font-weight: 600; margin: 12px 0 4px; color: #e5e7eb; }
        .rich-editor p  { margin: 8px 0; }
        .rich-editor ul { margin: 8px 0 8px 20px; list-style: disc; }
        .rich-editor ol { margin: 8px 0 8px 20px; list-style: decimal; }
        .rich-editor li { margin: 2px 0; }
        .rich-editor a  { color: #1ec1ff; text-decoration: underline; }
        .rich-editor pre { background: rgba(255,255,255,0.05); border-radius: 8px; padding: 12px; font-family: monospace; font-size: 0.85rem; margin: 10px 0; white-space: pre-wrap; }
        .rich-editor blockquote { border-left: 3px solid #1ec1ff; padding-left: 14px; margin: 10px 0; color: rgba(255,255,255,0.6); font-style: italic; }
        .rich-editor strong { color: #fff; }
      `}</style>
    </div>
  );
}
