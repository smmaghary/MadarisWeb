import { useEffect } from "react";

// Titre de l'onglet, comme les `<title>` de chaque vue HTML du v4.2.
export const usePageTitle = (title: string): void => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};
