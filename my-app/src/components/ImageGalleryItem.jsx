import React from "react";

export const ImageGalleryItem = ({ image, onClick }) => {
  const handleClick = () => onClick(image.largeImageURL);

  return (
    <li className="gallery-item" onClick={handleClick}>
      <img src={image.webformatURL} alt="" />
    </li>
  );
};
