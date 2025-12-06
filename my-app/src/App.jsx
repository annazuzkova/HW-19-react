import React, { useState, useCallback } from "react";
import { Searchbar } from "./components/Searchbar";
import { ImageGallery } from "./components/ImageGallery";
import { Button } from "./components/Button";
import { Loader } from "./components/Loader";
import { Modal } from "./components/Modal";
import "./App.css";

const API_KEY = "47940138-45f6da8175a44deb310961104";

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const fetchImages = useCallback(async (searchQuery, pageNum = 1) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://pixabay.com/api/?q=${searchQuery}&page=${pageNum}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
      );
      const data = await res.json();
      if (pageNum === 1) {
        setImages(data.hits);
      } else {
        setImages((prev) => [...prev, ...data.hits]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(
    (searchTerm) => {
      setQuery(searchTerm);
      setPage(1);
      fetchImages(searchTerm, 1);
    },
    [fetchImages]
  );

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchImages(query, nextPage);
  };

  const openModal = (largeImageURL) => {
    setSelectedImage(largeImageURL);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div>
      <Searchbar onSubmit={handleSearch} />
      <ImageGallery images={images} onImageClick={openModal} />
      {loading && <Loader />}
      {images.length > 0 && !loading && <Button onClick={loadMore} />}
      {selectedImage && <Modal src={selectedImage} onClose={closeModal} />}
    </div>
  );
}
