import React, { useMemo } from "react";
import { ImageGalleryItem } from "./ImageGalleryItem";

export const ImageGallery = ({ images, onImageClick }) => {
  const items = useMemo(() => {
    return images.map((img) => (
      <ImageGalleryItem key={img.id} image={img} onClick={onImageClick} />
    ));
  }, [images, onImageClick]);

  return <ul className="gallery">{items}</ul>;
};
