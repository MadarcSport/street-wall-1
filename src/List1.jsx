import React, { useState } from "react";

function ProductCard({ product }) {
  const [mainImage, setMainImage] = useState(product.defaultImage);
  const [activeIndex, setActiveIndex] = useState(0);

  const onThumbnailClick = (thumbSrc, index) => {
    setMainImage(thumbSrc);
    setActiveIndex(index);
  };

  return (
    <div className="gallery">
      <div className="main-image">
        <img src={mainImage} alt={product.title} />
      </div>

      <div className="thumbnails">
        {product.thumbnails.map((thumb, index) => (
          <button
            key={index}
            type="button"
            className={`thumbnail-button ${activeIndex === index ? "is-active" : ""}`}
            onClick={() => onThumbnailClick(thumb.src, index)}
            aria-label={`Show thumbnail ${index + 1}`}
          >
            <img src={thumb.src} alt={thumb.alt} />
          </button>
        ))}
      </div>

      <div className="product-info">
        <p className="title">{product.title}</p>
      </div>
    </div>
  );
}

export default ProductCard;

const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

export const citrusMatchaTea = {
  defaultImage: asset("wall3.jpg"),
  title:
    "Walking home along my street one quiet afternoon, I stopped in front of an old wall whose weathered texture and layered details felt alive, and that moment inspired me to turn a real wall photo into a rich, believable PBR material.",
  thumbnails: [
    { src: asset("wall3.jpg"), alt: "Product 1" },
    { src: asset("wall2.jpg"), alt: "Product 1" },
    { src: asset("wall1.jpg"), alt: "Product 1" },
  ],
};
