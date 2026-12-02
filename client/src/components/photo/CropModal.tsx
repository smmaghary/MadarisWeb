import { useEffect, useRef, useState } from "react";

import Cropper from "cropperjs";

import "cropperjs/dist/cropper.css";

import { useUploadPhoto } from "../../hooks/useUploadPhoto";

type CropModalProps = {
  imageDataUrl: string;
  onCancel: () => void;
  onStatus: (message: string, type: "" | "success" | "error") => void;
};

// Modale de nommage + recadrage carré de la photo, puis enregistrement local
// et envoi au serveur. Port de `showCropModal()` / `cropAndSavePhoto()` (v4.2).
function CropModal({ imageDataUrl, onCancel, onStatus }: CropModalProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const fileNameRef = useRef<HTMLInputElement>(null);
  const cropperRef = useRef<Cropper | null>(null);
  const uploadPhoto = useUploadPhoto();

  const [fileName, setFileName] = useState("");

  // Focus sur le nom du fichier à l'ouverture (comme `fileNameInput.focus()`)
  useEffect(() => {
    fileNameRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!imageRef.current) {
      return;
    }

    const cropper = new Cropper(imageRef.current, {
      aspectRatio: 1,
      viewMode: 1,
      guides: true,
      movable: true,
      zoomable: true,
      rotatable: true,
    });

    cropperRef.current = cropper;

    return () => {
      cropper.destroy();
      cropperRef.current = null;
    };
  }, []);

  // Téléchargement local de la photo recadrée (comportement du v4.2)
  const savePhoto = (blob: Blob, name: string) => {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const finalFileName = `${name}_${timestamp}.jpg`;

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = finalFileName;

      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      onStatus(`Photo saved as ${finalFileName}`, "success");
    } catch (error) {
      console.error("Error saving photo:", error);
      onStatus("Error saving photo. Please check permissions.", "error");
    }
  };

  const cropAndSavePhoto = () => {
    const trimmedName = fileName.trim();

    if (!trimmedName) {
      onStatus("Please enter a file name.", "error");
      return;
    }

    const cropper = cropperRef.current;

    if (!cropper) {
      onStatus("Please wait for image to load.", "error");
      return;
    }

    const canvas = cropper.getCroppedCanvas({
      width: 800,
      height: 800,
      imageSmoothingEnabled: true,
      imageSmoothingQuality: "high",
    });

    if (!canvas) {
      onStatus("Error cropping image.", "error");
      return;
    }

    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          onStatus("Error cropping image.", "error");
          return;
        }

        savePhoto(blob, trimmedName);

        try {
          const { ok, errorText } = await uploadPhoto(blob, trimmedName);

          if (ok) {
            onStatus("Photo uploaded to server successfully!", "success");
          } else {
            onStatus(`Failed to upload photo to server: ${errorText}`, "error");
          }
        } catch (error) {
          console.error("Error uploading photo to server:", error);
          onStatus("Error uploading photo to server.", "error");
        }

        onCancel();
      },
      "image/jpeg",
      0.9,
    );
  };

  return (
    <div className="crop-modal">
      <div className="crop-modal-content">
        <h3>Name Your Product Photo</h3>

        <input
          ref={fileNameRef}
          type="text"
          placeholder="Enter product name..."
          autoComplete="off"
          value={fileName}
          onChange={(event) => setFileName(event.target.value)}
          onKeyUp={(event) => {
            if (event.key === "Enter") {
              cropAndSavePhoto();
            }
          }}
        />

        <div className="crop-container">
          <img ref={imageRef} src={imageDataUrl} alt="Preview for cropping" />
        </div>

        <div className="crop-buttons">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" onClick={cropAndSavePhoto}>
            Save Photo
          </button>
        </div>
      </div>
    </div>
  );
}

export default CropModal;
