import "./ImageModal.css";

type ImageModalProps = {
  src: string;
  onClose: () => void;
};

// Fenêtre d'agrandissement de l'image produit.
// Comportement du v4.2 : fermeture par la croix, par un clic à l'extérieur
// ou par la touche Échap.
function ImageModal({ src, onClose }: ImageModalProps) {
  if (!src) {
    return null;
  }

  return (
    <div
      className="image-modal"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onClose();
        }
      }}
    >
      <button
        type="button"
        className="image-modal-close"
        aria-label="Fermer"
        onClick={onClose}
      >
        &times;
      </button>
      <img className="image-modal-content" src={src} alt="" />
    </div>
  );
}

export default ImageModal;
