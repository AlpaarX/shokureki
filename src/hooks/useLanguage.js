import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

export default function useLanguage() {
  return useContext(LanguageContext);
}
