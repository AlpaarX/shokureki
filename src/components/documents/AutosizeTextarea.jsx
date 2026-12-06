import React from "react";

export default function AutosizeTextarea({ value, ...props }) {
  return (
    <div className="autosize-textarea" data-content={value ?? ""}>
      <textarea rows={1} value={value} {...props} />
    </div>
  );
}
