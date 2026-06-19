function PhotoModal({ photos, currentIndex, onClose, onNavigate }) {
  if (currentIndex === null) return null;

  const photo = photos[currentIndex];

  const goPrev = () => {
    const newIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
    onNavigate(newIndex);
  };

  const goNext = () => {
    const newIndex = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIndex);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <button className="modal-nav modal-prev" onClick={goPrev}>
          ‹
        </button>

        <img src={photo.image} alt={photo.title} />

        <h2>{photo.title}</h2>
        <p>{photo.category}</p>
        <p>{photo.description}</p>

        <button className="modal-nav modal-next" onClick={goNext}>
          ›
        </button>
      </div>
    </div>
  );
}

export default PhotoModal;