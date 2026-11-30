import React, { useState } from "react";

function Image() {
  const [images, setImages] = useState([{ id: 1, width: 600 }]);

  const handleAdd = () => {
    setImages((prev) => [...prev, { id: Date.now(), width: 600 }]);
  };

  const handleZoomIn = () => {
    setImages((prev) =>
      prev.map((img, idx) =>
        idx === prev.length - 1 && img.width < 1100
          ? { ...img, width: img.width + 60 }
          : img
      )
    );
  };

  const handleZoomOut = () => {
    setImages((prev) =>
      prev.map((img, idx) =>
        idx === prev.length - 1 && img.width > 180
          ? { ...img, width: img.width - 60 }
          : img
      )
    );
  };

  const handleDelete = () => {
    setImages((prev) => prev.slice(0, -1));
  };

  return (
    <div>
      <div className="image-container">
        {images.map((item) => (
          <a
            key={item.id}
            href="https://kyivcity.gov.ua/"
            target="_blank"
            rel="noopener noreferrer"
            title="Офіційний портал Києва"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/kyiv.jpg`}
              alt="Панорама міста Київ"
              style={{ width: `${item.width}px` }}
            />
          </a>
        ))}
      </div>

      <div className="controls">
        <button type="button" onClick={handleAdd}>Додати</button>
        <button type="button" onClick={handleZoomIn}>Збільшити</button>
        <button type="button" onClick={handleZoomOut}>Зменшити</button>
        <button type="button" onClick={handleDelete}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;