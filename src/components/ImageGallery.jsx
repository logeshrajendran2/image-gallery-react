import React, { Fragment } from "react";
import images from "../data/images";
import ImageCard from "./ImageCard";

const ImageGallery = () => {
  return (
    <Fragment>
      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            url={img.url}
            title={img.title}
            description={img.description}
          />
        ))}
      </div>
    </Fragment>
  );
};

export default ImageGallery;
