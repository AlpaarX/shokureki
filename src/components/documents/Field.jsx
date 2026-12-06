import React from "react";
import AutosizeTextarea from "./AutosizeTextarea";

export default function Field({ label, value, onChange, multiline = false }) {
  const Control = multiline ? AutosizeTextarea : "input";

  return (
    <label className={multiline ? "editor-field editor-field-wide" : "editor-field"}>
      <span>{label}</span>
      <Control value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
