import { useCallback, useEffect, useRef, useState } from "react";

type CameraCaptureProps = {
  onCapture: (imageDataUrl: string) => void;
  onStatus: (message: string, type: "" | "success" | "error") => void;
};

type FacingMode = "environment" | "user";
type FlashState = "off" | "on" | "torch";

// Aperçu caméra + déclencheur, avec bascule de la caméra et simulation du flash.
// Port de `initializeCamera()` / `capturePhoto()` / `toggleFlash()` du v4.2.
function CameraCapture({ onCapture, onStatus }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<FacingMode>("environment");
  const [flashState, setFlashState] = useState<FlashState>("off");
  const [isCameraReady, setIsCameraReady] = useState(false);

  const initializeCamera = useCallback(
    async (mode: FacingMode, isCancelled: () => boolean) => {
      try {
        onStatus("Accessing camera...", "");

        // Arrêt du flux précédent avant d'ouvrir le nouveau
        for (const track of streamRef.current?.getTracks() ?? []) {
          track.stop();
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: mode,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        // Le composant a été démonté (ou la caméra changée) pendant l'attente
        if (isCancelled()) {
          for (const track of stream.getTracks()) {
            track.stop();
          }

          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setIsCameraReady(true);
        onStatus("", "");
      } catch (error) {
        console.error("Error accessing camera:", error);
        onStatus("Cannot access camera. Please check permissions.", "error");
        setIsCameraReady(false);
      }
    },
    [onStatus],
  );

  useEffect(() => {
    let cancelled = false;

    void initializeCamera(facingMode, () => cancelled);

    return () => {
      cancelled = true;

      for (const track of streamRef.current?.getTracks() ?? []) {
        track.stop();
      }

      streamRef.current = null;
    };
  }, [facingMode, initializeCamera]);

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      context?.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Effet de flash simulé (l'API web ne pilote pas le flash matériel)
      if (flashState !== "off" && context) {
        context.fillStyle = "rgba(255, 255, 255, 0.2)";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      onCapture(canvas.toDataURL("image/jpeg", 0.9));
    } catch (error) {
      console.error("Error capturing photo:", error);
      onStatus("Error capturing photo.", "error");
    }
  };

  const toggleFlash = () => {
    setFlashState((current) => {
      if (current === "off") {
        return "on";
      }

      return current === "on" ? "torch" : "off";
    });
  };

  const flashIcon = flashState === "torch" ? "🔦" : "⚡";
  const flashText =
    flashState === "off"
      ? "Flash: Off"
      : flashState === "on"
        ? "Flash: On"
        : "Flash: Torch";

  return (
    <div className="camera-section">
      <video
        className="camera-preview"
        ref={videoRef}
        autoPlay
        playsInline
        muted
      />

      <div className="photo-controls">
        <div className="control-row">
          <button
            type="button"
            className="capture-btn"
            disabled={!isCameraReady}
            onClick={capturePhoto}
          >
            <i>📷</i> Take Photo
          </button>
        </div>
        <div className="control-row">
          <button type="button" onClick={() => window.history.back()}>
            <i>⬅️</i> Back
          </button>
          <button
            type="button"
            className={`flash-btn${flashState === "off" ? "" : " active"}`}
            onClick={toggleFlash}
          >
            <i>{flashIcon}</i> {flashText}
          </button>
          <button
            type="button"
            disabled={!isCameraReady}
            onClick={() =>
              setFacingMode((current) =>
                current === "environment" ? "user" : "environment",
              )
            }
          >
            <i>🔄</i> Switch Camera
          </button>
        </div>
      </div>
    </div>
  );
}

export default CameraCapture;
