import React from "react";
import useLanguage from "../../hooks/useLanguage";
import AutosizeTextarea from "./AutosizeTextarea";

export default function CvDocument({ onChange, version }) {
  const { text } = useLanguage();

  return (
    <div className="cv-editor-scroll">
      <AutosizeTextarea
        className="cv-editor"
        value={version.content}
        onChange={(event) => onChange({ content: event.target.value })}
        onKeyDown={(event) => {
          if (event.key !== "Tab" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          const editor = event.currentTarget;
          editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end");
          onChange({ content: editor.value });
        }}
        spellCheck={false}
        aria-label={text.markdownEditor}
      />
    </div>
  );
}
