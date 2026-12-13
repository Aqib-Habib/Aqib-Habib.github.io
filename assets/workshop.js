const pins = [...document.querySelectorAll('.workbench a')];
function selectStation(hash) {
  const pin = pins.find(a => a.hash === hash);
  if (!pin) return;
  for (const link of pins) {
    document.querySelector(link.hash).open = link === pin;
  }
}
pins.forEach(pin => pin.addEventListener('click', event => {
  event.preventDefault();
  selectStation(pin.hash);
  history.replaceState(null, '', pin.hash);
  const station = document.querySelector(pin.hash);
  station.querySelector('summary').focus({preventScroll: true});
  if (station.getBoundingClientRect().bottom > innerHeight) {
    station.scrollIntoView({block: 'center'});
  }
}));
selectStation(location.hash);
addEventListener('hashchange', () => selectStation(location.hash));

const search = document.querySelector('#equipment input');
const catalog = document.querySelector('#inventory');
const message = document.querySelector('.empty');
const count = document.querySelector('.catalog-note [role=status]');
const normalise = text => text.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
function filterTools() {
  const query = normalise(search.value);
  let shown = 0;
  for (const card of catalog.children) {
    const category = normalise(card.querySelector('h3').textContent).includes(query);
    for (const item of card.querySelectorAll('li')) {
      item.hidden = !category && !normalise(item.textContent).includes(query);
      if (!item.hidden) shown++;
    }
    card.hidden = !card.querySelector('li:not([hidden])');
  }
  count.textContent = shown + (shown === 1 ? ' Entry' : ' Entries');
  message.hidden = shown > 0;
}
search.parentElement.hidden = false;
search.addEventListener('input', filterTools);
message.querySelector('button').onclick = () => {
  search.value = '';
  filterTools();
  search.focus();
};
filterTools();

const gallery = document.querySelector('dialog');
const photos = [...document.querySelectorAll('.enlarge')];
let currentPhoto = 0;
function displayPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const link = photos[currentPhoto];
  const img = gallery.querySelector('img');
  img.src = link.href;
  img.alt = link.closest('figure, article').querySelector('img').alt;
  const title = link.closest('article')?.querySelector('h3').textContent;
  gallery.querySelector('span').textContent = (currentPhoto+1) + ' / ' + photos.length + ' · ' +
    (title ? title + ' · AI Illustration' : 'My Workshop · AI-Retouched Photo');
}
photos.forEach((link,index) => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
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
