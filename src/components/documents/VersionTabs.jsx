import React, { useLayoutEffect, useRef } from "react";
import { FileText, Languages, Lock, Plus, X } from "lucide-react";

import useLanguage from "../../hooks/useLanguage";

export default function VersionTabs({
  activeId,
  documentType,
  nameDraft,
  onAdd,
  onCancelRename,
  onClose,
  onFinishRename,
  onNameDraftChange,
  onSelect,
  onStartRename,
  renamingId,
  versions,
}) {
  const { language, text } = useLanguage();
  const activeTabRef = useRef(null);
  const addButtonRef = useRef(null);
  const lastVersionActive = activeId === versions.at(-1)?.id;

  useLayoutEffect(() => {
    const target = lastVersionActive ? addButtonRef.current : activeTabRef.current;
    target?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId, language, lastVersionActive]);

  return (
    <div className="version-toolbar">
      <div className="document-version-tabs" role="tablist" aria-label={text.versions}>
        {versions.map((version) => {
          const selected = activeId === version.id;
          return (
            <div
              key={version.id}
              ref={selected ? activeTabRef : null}
              className="version-tab"
              onClick={() => onSelect(version.id)}
              onDoubleClick={() => onStartRename(version)}
              onAuxClick={(event) => {
                if (event.button === 1) {
                  event.preventDefault();
                  onClose(version.id);
                }
              }}
              onKeyDown={(event) => {
                if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                  event.preventDefault();
                  onSelect(version.id);
                }
              }}
              title={version.isTemplate ? text.lockedTemplate : version.title}
              role="tab"
              tabIndex={0}
              aria-selected={selected}
            >
              {version.isTemplate
                ? <Lock size={14} />
                : documentType === "rirekisho" ? <Languages size={14} /> : <FileText size={14} />}
              {renamingId === version.id ? (
                <input
                  className="version-input"
                  value={nameDraft}
                  onChange={(event) => onNameDraftChange(event.target.value)}
                  onClick={(event) => event.stopPropagation()}
                  onDoubleClick={(event) => event.stopPropagation()}
                  onBlur={() => onFinishRename(version.id)}
                  onKeyDown={(event) => {
                    event.stopPropagation();
                    if (event.key === "Enter") event.currentTarget.blur();
                    if (event.key === "Escape") onCancelRename();
                  }}
                  aria-label={text.versionName}
                  autoFocus
                />
              ) : (
                <span className="min-w-0 flex-1 truncate">{version.isTemplate ? text.template : version.title}</span>
              )}
              {!version.isTemplate && (
                <button
                  className="version-close"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onClose(version.id);
                  }}
                  title={text.closeVersion(version.title)}
                  aria-label={text.closeVersion(version.title)}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      <button
        className="add-version"
        type="button"
        ref={addButtonRef}
        onClick={onAdd}
        title={text.newVersion}
        aria-label={text.newVersion}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
