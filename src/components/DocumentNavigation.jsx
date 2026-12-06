import React from "react";
import useLanguage from "../hooks/useLanguage";
import { BriefcaseBusiness, FileText, Languages } from "lucide-react";

export const documentTypes = {
  cv: { label: "CV", icon: FileText },
  rirekisho: { label: "履歴書", icon: Languages },
  shokumu: { label: "職務経歴書", icon: BriefcaseBusiness },
};

export default function DocumentNavigation({ activeTab, onChange }) {
  const { text } = useLanguage();

  return (
    <nav className="document-navigation" aria-label={text.documents}>
      {Object.entries(documentTypes).map(([id, { label, icon: Icon }]) => (
        <button
          className="document-link"
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-current={activeTab === id ? "page" : undefined}
          title={text.documentTypes[id]}
        >
          <Icon size={17} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
