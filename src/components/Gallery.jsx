import React, { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";

const LIMIT = 4;

function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(
    Number(localStorage.getItem("page")) || 1
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPhotos();
  }, [page]);

  const loadPhotos = async () => {
    setLoading(true);

    try {
      const data = await fetchPhotos(page, LIMIT);
      setPhotos(data);
      localStorage.setItem("page", page);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  const nextPage = () => {
    setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Gallery</h1>

      {loading && <p>Loading...</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {photos.map((photo) => (
          <div key={photo.id} style={{ width: "220px" }}>
            <img
              src={photo.download_url}
              alt={photo.author}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <p>{photo.author}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={prevPage} disabled={page === 1}>
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page: {page}
        </span>

        <button onClick={nextPage}>Next</button>
      </div>
    </div>
  );
}

export default Gallery;