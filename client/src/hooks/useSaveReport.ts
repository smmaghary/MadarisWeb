import { useCallback, useState } from "react";

import { useSynthesis } from "../contexts/SynthesisContext";
import { SAVE_REPORT_URL, apiUrl } from "../lib/api";
import { clearStockValues, readFilledStockFields } from "../lib/storage";

// Enregistrement des saisies dans un rapport texte côté serveur.
// Port de `window.saveReport` (public/js/common.js) : mêmes messages, même
// contenu de fichier (`<clé>:<nom>/<valeurs>`), même nettoyage après succès.

export const useSaveReport = () => {
  const { reload } = useSynthesis();
  const [isSaving, setIsSaving] = useState(false);

  // Y a-t-il des saisies à enregistrer ?
  const hasData = useCallback(() => readFilledStockFields().length > 0, []);

  const saveReport = useCallback(
    async (name: string) => {
      const dataToSave = readFilledStockFields();

      if (dataToSave.length === 0) {
        alert("Il n'y a aucune donnée à enregistrer.");
        return;
      }

      setIsSaving(true);

      try {
        const responses = await Promise.all(
          dataToSave.map(({ key, value }) =>
            fetch(apiUrl(SAVE_REPORT_URL), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                fileName: key,
                content: `${key}:${name}/${value}`,
              }),
            }),
          ),
        );

        if (responses.every((response) => response.ok)) {
          alert("Rapport enregistré avec succès !");
          clearStockValues(dataToSave.map(({ key }) => key));
          reload();
        } else {
          alert("Une erreur est survenue lors de l'enregistrement.");
        }
      } catch (error) {
        console.error("Error saving report:", error);
        alert("Erreur de communication avec le serveur.");
      } finally {
        setIsSaving(false);
      }
    },
    [reload],
  );

  return { hasData, saveReport, isSaving };
};
