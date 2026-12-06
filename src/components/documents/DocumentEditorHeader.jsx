import React from "react";
import useLanguage from "../../hooks/useLanguage";
import { PencilLine } from "lucide-react";

export default function DocumentEditorHeader({ title, isTemplate, onTitleChange, Icon }) {
  const { text } = useLanguage();

  return (
    <div className="pane-heading editor-heading">
      <h2><Icon size={16} aria-hidden="true" /> {text.editor}</h2>
      <label className="editor-title">
        <input
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          readOnly={isTemplate}
          aria-label={text.versionName}
        />
        {!isTemplate && <PencilLine size={13} aria-hidden="true" />}
      </label>
    </div>
  );
}
