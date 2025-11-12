type EditorProps = {
  code: string;
  setCode: (val: string) => void;
};

export default function Editor({ code, setCode }: EditorProps) {
  return (
    <div className="editor-container">
      <textarea
        className="code-editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}
