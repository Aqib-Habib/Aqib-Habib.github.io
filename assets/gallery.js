const gallery = document.querySelector('dialog');
const photos = [...document.querySelectorAll('.enlarge')];
let currentPhoto = 0;
function displayPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const link = photos[currentPhoto];
  const img = gallery.querySelector('img');
  img.src = link.href;
  img.alt = link.closest('figure, article').querySelector('img').alt;
  const caption = link.closest('.gallery figure')?.querySelector('figcaption')?.textContent;
  const title = link.closest('.stations article')?.querySelector('h3')?.textContent;
  const download = gallery.querySelector('a[download]');
  if (download) download.href = link.href;
  gallery.querySelector('span').textContent = (currentPhoto+1) + ' / ' + photos.length + ' · ' +
    (caption || (title ? title + ' · AI Illustration' : 'My Workshop · AI-Retouched Photo'));
}
photos.forEach((link,index) => link.addEventListener('click', event => {
  if (!gallery.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  displayPhoto(index);
  gallery.showModal();
}));
const [previousImage,nextImage] = gallery.querySelectorAll('div button');
previousImage.onclick = () => displayPhoto(currentPhoto-1);
nextImage.onclick = () => displayPhoto(currentPhoto+1);
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') previousImage.click();
  if (event.key === 'ArrowRight') nextImage.click();
});
