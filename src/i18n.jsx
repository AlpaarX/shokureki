import React, { useEffect, useState } from "react";
import { LanguageContext } from "./hooks/useLanguage";

const messages = {
  en: {
    language: "Language",
    documents: "Documents",
    storedLocally: "Stored on this device",
    exportPdf: "Export PDF",
    versions: "Versions",
    template: "Template",
    lockedTemplate: "Template (locked tab)",
    newVersion: "New version",
    versionName: "Version name",
    closeVersion: (title) => `Close ${title}`,
    documentView: "Document view",
    documentEditor: "Document editor",
    editor: "Editor",
    edit: "Edit",
    markdownEditor: "CV Markdown editor",
    documentPreview: "Document preview",
    preview: "Preview",
    previewPages: "Preview pages",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
    documentTypes: {
      cv: "English CV",
      rirekisho: "履歴書",
      shokumu: "職務経歴書",
    },
    photo: "ID photo",
    choosePhoto: "Choose photo",
    photoAttached: "Photo attached",
    noPhoto: "No photo selected",
    removePhoto: "Remove photo",
    experience: (number) => `Experience ${number}`,
    addExperience: "Add experience",
    removeExperience: (number) => `Remove experience ${number}`,
    fields: {
      date: "Date", name: "Full name", furigana: "Name reading (furigana)",
      birthDate: "Date of birth", gender: "Gender", postalCode: "Postal code",
      addressFurigana: "Address reading (optional)", address: "Address", phone: "Phone",
      email: "Email", desiredRole: "Desired role", summary: "Professional summary",
      skills: "Skills and technologies", education: "Education", workHistory: "Work history",
      certifications: "Licenses and certifications", motivation: "Motivation for applying",
      selfPr: "Professional strengths", requests: "Preferences and requests",
      careerSkills: "Relevant experience and skills", languages: "Certifications and languages",
      period: "Period", company: "Company", business: "Business activities",
      employmentType: "Employment type", role: "Role", responsibilities: "Responsibilities",
      achievements: "Achievements", technologies: "Technologies",
    },
  },
  ja: {
    language: "表示言語",
    documents: "書類",
    storedLocally: "この端末に保存",
    exportPdf: "PDF出力",
    versions: "バージョン",
    template: "テンプレート",
    lockedTemplate: "テンプレート（固定タブ）",
    newVersion: "バージョンを追加",
    versionName: "バージョン名",
    closeVersion: (title) => `${title}を閉じる`,
    documentView: "書類の表示",
    documentEditor: "書類の編集",
    editor: "エディター",
    edit: "編集",
    markdownEditor: "英文CVのMarkdownエディター",
    documentPreview: "書類のプレビュー",
    preview: "プレビュー",
    previewPages: "プレビューページ",
    lightTheme: "ライトテーマに切り替える",
    darkTheme: "ダークテーマに切り替える",
    documentTypes: {
      cv: "英文CV",
      rirekisho: "履歴書",
      shokumu: "職務経歴書",
    },
    photo: "証明写真",
    choosePhoto: "写真を選択",
    photoAttached: "写真を添付済み",
    noPhoto: "写真が選択されていません",
    removePhoto: "写真を削除",
    experience: (number) => `職歴 ${number}`,
    addExperience: "職歴を追加",
    removeExperience: (number) => `職歴 ${number} を削除`,
    fields: {
      date: "作成日", name: "氏名", furigana: "ふりがな",
      birthDate: "生年月日", gender: "性別", postalCode: "郵便番号",
      addressFurigana: "現住所ふりがな（任意）", address: "現住所", phone: "電話",
      email: "メール", desiredRole: "志望職種", summary: "職務要約",
      skills: "得意分野・技術", education: "学歴", workHistory: "職歴",
      certifications: "免許・資格", motivation: "志望動機",
      selfPr: "自己PR", requests: "本人希望欄",
      careerSkills: "活かせる経験・知識・技術", languages: "資格・語学",
      period: "期間", company: "会社名", business: "事業内容",
      employmentType: "雇用形態", role: "職種", responsibilities: "担当業務",
      achievements: "実績・取り組み", technologies: "使用技術",
    },
  },
};

const LANGUAGE_KEY = "shokureki.language";

function initialLanguage() {
  const saved = window.localStorage.getItem(LANGUAGE_KEY);
  if (saved === "en" || saved === "ja") return saved;
  return /^ja(?:-|$)/i.test(window.navigator.language) ? "ja" : "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(LANGUAGE_KEY, language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, text: messages[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}
