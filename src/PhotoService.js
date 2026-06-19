import photos from "./data";

export const fetchPhotos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(photos);
    }, 2000);
  });
};