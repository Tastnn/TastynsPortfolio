document.querySelectorAll('.image-row2 img').forEach(img => {
  img.onload = () => {
    if (img.naturalWidth > img.naturalHeight) {
      img.classList.add('landscape');
    } else {
      img.classList.add('portrait');
    }
  }
})