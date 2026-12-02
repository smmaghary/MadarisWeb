import { useEffect, useRef, useState } from "react";

import "./SaveReportModal.css";

type SaveReportModalProps = {
  onCancel: () => void;
  onConfirm: (name: string) => void;
};

// Demande du nom de l'utilisateur avant l'enregistrement du rapport.
// Reprend la modale du v4.2 : Entrée valide, Échap annule, nom obligatoire.
function SaveReportModal({ onCancel, onConfirm }: SaveReportModalProps) {
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const confirm = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      alert("Le nom est obligatoire.");
      return;
    }

    onConfirm(trimmedName);
  };

  return (
    <div className="save-report-overlay">
      <div className="save-report-content">
        <h2>Enregistrer le rapport</h2>
        <p>Veuillez entrer votre nom :</p>
        <input
          ref={inputRef}
          type="text"
          placeholder="Votre nom..."
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyUp={(event) => {
            if (event.key === "Enter") {
              confirm();
            } else if (event.key === "Escape") {
              onCancel();
            }
          }}
        />
        <div className="save-report-buttons">
          <button type="button" onClick={onCancel}>
            Annuler
          </button>
          <button type="button" onClick={confirm}>
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}

export default SaveReportModal;
