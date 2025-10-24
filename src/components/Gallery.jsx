import React, { useState, useRef } from "react";
import "../styles/gallery.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const scrollRef = useRef(null);

  const handleAddImage = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const newImages = files.map((file) => URL.createObjectURL(file));
      setImages((prev) => [...prev, ...newImages]);
    }
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="gallery-card">
      <div className="gallery-header">
        <h3>Gallery</h3>
        <div className="gallery-controls">
          <label className="add-image-btn">
            + Add Image
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddImage}
            />
          </label>
          <button className="nav-btn" onClick={scrollLeft}>
            <FaChevronLeft />
          </button>
          <button className="nav-btn" onClick={scrollRight}>
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="gallery-container" ref={scrollRef}>
        {images.length === 0 ? (
          <p className="no-image-text">No images yet. Click + Add Image!</p>
        ) : (
          images.map((src, index) => (
            <div className="image-box" key={index}>
              <img src={src} alt={`Uploaded ${index}`} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Gallery;
