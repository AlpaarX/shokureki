import React, { useEffect, useState } from "react";
import DocumentsView from "./components/documents/DocumentsView";
import useTheme from "./hooks/useTheme";
import { LanguageProvider } from "./i18n";

const STORAGE_KEY = "shokureki.documents.v1";
const DOCUMENT_TABS = ["cv", "rirekisho", "shokumu"];

function documentTabFromLocation() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const route = window.location.pathname
    .slice(window.location.pathname.startsWith(basePath) ? basePath.length : 0)
    .replace(/^\/+|\/+$/g, "");
  return DOCUMENT_TABS.includes(route) ? route : "cv";
}

function pathForDocumentTab(tab) {
  const basePath = import.meta.env.BASE_URL;
  return tab === "cv" ? basePath : `${basePath}${tab}/`;
}

function loadDocuments() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [documents, setDocuments] = useState(loadDocuments);
  const [documentTab, setDocumentTab] = useState(documentTabFromLocation);
  const [theme, setTheme] = useTheme();

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    const handlePopState = () => setDocumentTab(documentTabFromLocation());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const labels = {
      cv: "CV",
      rirekisho: "履歴書",
      shokumu: "職務経歴書",
    };
    document.title = `${labels[documentTab]} — 職歴`;
  }, [documentTab]);

  const selectDocumentTab = (tab) => {
    if (tab === documentTab) return;
    window.history.pushState({ documentTab: tab }, "", pathForDocumentTab(tab));
    setDocumentTab(tab);
  };

  return (
    <LanguageProvider>
      <DocumentsView
        documents={documents}
        documentTab={documentTab}
        onDocumentTabChange={selectDocumentTab}
        onDocumentsChange={setDocuments}
        onThemeChange={setTheme}
        theme={theme}
      />
    </LanguageProvider>
  );
}
