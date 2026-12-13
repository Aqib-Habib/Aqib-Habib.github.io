const mast = document.querySelector('.mast');
const menu = document.querySelector('#navlinks');
const button = document.querySelector('#menuBtn');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}
button.onclick = () => toggleMenu(!menu.classList.contains('open'));
document.addEventListener('click', e => {
  if (!button.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    button.focus();
  }
});
const progress = document.querySelector('.read-progress');
const links = [...document.querySelectorAll('#navlinks a[href^="#"],.reach[href^="#"],.toc a')];
function updateNav(){
  mast.classList.toggle('solid', scrollY > 24);
  if(progress) {
    const height = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + Math.min(1,scrollY / Math.max(1,height)) + ')';
  }
  const current = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 145).pop();
  links.forEach(a => {
    a.classList.toggle('active',a === current);
    if (a === current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', updateNav, {passive:true});
addEventListener('resize',updateNav);
updateNav();
document.querySelector('#yr').textContent = new Date().getFullYear();
const localTime = document.querySelector('#local');
if(localTime) {
  const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
  function tick(){ localTime.textContent = clock.format(new Date()); }
  tick();
  setInterval(tick, 15000);
}
const layouts = document.querySelectorAll('.layouts button');
layouts.forEach((button,index) => button.onclick = () => {
  document.querySelector('.work-grid').classList.toggle('list', index === 1);
  layouts.forEach(item => item.setAttribute('aria-pressed', item === button));
});
const filters = document.querySelectorAll('.filters button');
filters.forEach((button,index) => button.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', item === button));
  document.querySelectorAll('.work-grid .card').forEach(card => {
    card.hidden = index !== 0 && !card.dataset.groups.split(' ').includes(String(index));
  });
});
document.querySelectorAll('a[href="#references-grid"]').forEach(link => link.addEventListener('click',()=>{
  document.querySelector('#references-grid').open=true;
}));
const copy = document.querySelector('#copy');
if(copy) copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText('aqib.habib@tum.de');
    copy.textContent='Email Copied';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(document.querySelector('.contact p a'));
    range.setEnd(range.endContainer.firstChild, 'aqib.habib@tum.de'.length);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copy.textContent='Email Selected';
  }
  setTimeout(()=>copy.textContent='Copy Email',2500);
};
