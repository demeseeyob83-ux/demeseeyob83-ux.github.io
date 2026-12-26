const anime = [
  { title:'Attack on Titan', score:'9.1', episodes:'25 Episodes', genres:'Action · Dark Fantasy', art:'linear-gradient(145deg,#7e332c,#181c22 55%,#050608)' },
  { title:'Jujutsu Kaisen', score:'8.7', episodes:'24 Episodes', genres:'Action · Supernatural', art:'linear-gradient(145deg,#29446f,#17151e 55%,#08090d)' },
  { title:'Demon Slayer', score:'8.8', episodes:'26 Episodes', genres:'Action · Adventure', art:'linear-gradient(145deg,#4f7f72,#1c1d24 55%,#08090d)' },
  { title:'One Piece', score:'9.0', episodes:'1100+ Episodes', genres:'Adventure · Fantasy', art:'linear-gradient(145deg,#b67a2d,#26364d 55%,#090b10)' },
  { title:'Spy x Family', score:'8.6', episodes:'25 Episodes', genres:'Comedy · Action', art:'linear-gradient(145deg,#6a8c67,#29243e 55%,#090a0e)' }
];

const continueWatching = [
  { title:'Chainsaw Man', ep:'Episode 8', progress:62, art:'linear-gradient(135deg,#c05b42,#171a22)' },
  { title:'Vinland Saga', ep:'Episode 14', progress:38, art:'linear-gradient(135deg,#6d7d78,#20242b)' },
  { title:'My Hero Academia', ep:'Episode 21', progress:76, art:'linear-gradient(135deg,#4d87a7,#24212e)' }
];

const grid = document.getElementById('trendingGrid');
const continueGrid = document.getElementById('continueGrid');

function cardTemplate(item) {
  return `<article class="anime-card" data-title="${item.title.toLowerCase()}">
    <div class="poster" style="--art:${item.art}"><div class="card-score"><b>★</b> ${item.score}</div><div class="episode-badge">${item.episodes}</div></div>
    <h3>${item.title}</h3><div class="genres">${item.genres}</div>
  </article>`;
}

grid.innerHTML = anime.map(cardTemplate).join('');
continueGrid.innerHTML = continueWatching.map(item => `<article class="continue-card"><div class="continue-art" style="--art:${item.art}"></div><div class="continue-info"><h3>${item.title}</h3><p>${item.ep}</p><div class="bar"><span style="width:${item.progress}%"></span></div></div></article>`).join('');

const modal = document.getElementById('watchModal');
const openModal = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
document.getElementById('watchDeathNote').addEventListener('click', openModal);
document.querySelector('.close-modal').addEventListener('click', closeModal);
document.querySelector('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();document.getElementById('search').focus();} });

document.getElementById('favoriteHero').addEventListener('click', e => e.currentTarget.classList.toggle('active'));

document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active')); btn.classList.add('active');
}));

const search = document.getElementById('search');
search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  document.querySelectorAll('.anime-card').forEach(card => card.style.display = !q || card.dataset.title.includes(q) ? '' : 'none');
});
