import { useState } from "react";

function PhotoCard({ photo, onClick }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="card" onClick={onClick}>
      <img src={photo.image} alt={photo.title} />
      <h3>{photo.title}</h3>
      <p>{photo.category}</p>
      <p>{photo.description}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setLikes(likes + 1);
        }}
      >
        ❤️ {likes}
      </button>
    </div>
  );
}

export default PhotoCard;