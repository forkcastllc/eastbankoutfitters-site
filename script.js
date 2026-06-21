document.querySelectorAll(".asset-frame > img").forEach((image) => {
  const frame = image.parentElement;

  const showImage = () => {
    frame.classList.add("asset-loaded");
    frame.classList.remove("asset-missing");
  };

  const showFallback = () => {
    frame.classList.add("asset-missing");
    frame.classList.remove("asset-loaded");
  };

  image.addEventListener("load", showImage);
  image.addEventListener("error", showFallback);

  if (image.complete) {
    image.naturalWidth > 0 ? showImage() : showFallback();
  }
});
