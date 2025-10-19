
import React, { useState } from "react";

const HeartButton = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleClick = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        color: isFavorite ? "red" : "white",
        fontSize: "2rem",
        border: "none",
        background: "none",
        cursor: "pointer"
      }}
    >
      ❤️
    </button>
  );
};

export default HeartButton;
