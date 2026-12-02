import { useCallback, useEffect, useRef, useState } from "react";

import CameraCapture from "../../components/photo/CameraCapture";
import CropModal from "../../components/photo/CropModal";
import { usePageTitle } from "../../hooks/usePageTitle";

import "./PhotoCapturePage.css";

type Status = {
  message: string;
  type: "" | "success" | "error";
};

// Écran MADARIS-PHOTOS : prise de vue, recadrage, téléchargement local et envoi.
// Port du script inline de `src/views/photoProduit.html` (v4.2).
function PhotoCapturePage() {
  usePageTitle("Product Photo Capture with Flash & Crop");

  const [status, setStatus] = useState<Status>({ message: "", type: "" });
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showStatus = useCallback(
    (message: string, type: "" | "success" | "error") => {
      if (hideTimeoutRef.current !== null) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }

      setStatus({ message, type });

      // Les messages de succès disparaissent au bout de 3 secondes (v4.2)
      if (type === "success") {
        hideTimeoutRef.current = setTimeout(() => {
          setStatus({ message: "", type: "" });
        }, 3000);
      }
    },
    [],
  );

  useEffect(
    () => () => {
      if (hideTimeoutRef.current !== null) {
        clearTimeout(hideTimeoutRef.current);
      }
    },
    [],
  );

  return (
    <div className="photo-page">
      <div className="photo-container">
        <header>
          <h1>MADARIS-PHOTOS</h1>
        </header>

        <CameraCapture onCapture={setCapturedImage} onStatus={showStatus} />

        {status.message ? (
          <div className={`photo-status ${status.type}`}>{status.message}</div>
        ) : null}
      </div>

      {capturedImage ? (
        <CropModal
          imageDataUrl={capturedImage}
          onCancel={() => setCapturedImage(null)}
          onStatus={showStatus}
        />
      ) : null}
    </div>
  );
}

export default PhotoCapturePage;
