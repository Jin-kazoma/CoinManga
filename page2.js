  const catalogData = [
  { title: "Solo Leveling", genre: "Action / Fantasy", chapter: "Ch. 200", rating: "4.9", status: "Completed", type: "Manhwa", badge: "completed", seed: "pg2_1" },
  { title: "Omniscient Reader's Viewpoint", genre: "Isekai / Action", chapter: "Ch. 180", rating: "4.8", status: "Ongoing", type: "Manhwa", badge: "ongoing", seed: "pg2_2" },
  { title: "Tower of God", genre: "Fantasy / Adventure", chapter: "Ch. 618", rating: "4.7", status: "Ongoing", type: "Manhwa", badge: "ongoing", seed: "pg2_3" },
  { title: "Nano Machine", genre: "Martial Arts / Manhwa", chapter: "Ch. 230", rating: "4.8", status: "Ongoing", type: "Manhwa", badge: "new", seed: "pg2_4" },
  { title: "Murim Login", genre: "Action / Manhwa", chapter: "Ch. 172", rating: "4.6", status: "Ongoing", type: "Manhwa", badge: "ongoing", seed: "pg2_5" },
  { title: "Second Life Ranker", genre: "Action / RPG", chapter: "Ch. 165", rating: "4.7", status: "Completed", type: "Manhwa", badge: "completed", seed: "pg2_6" },
  { title: "Weak Hero", genre: "Action / School", chapter: "Ch. 280", rating: "4.8", status: "Ongoing", type: "Manhwa", badge: "hot", seed: "pg2_7" },
  { title: "Eleceed", genre: "Action / Comedy", chapter: "Ch. 290", rating: "4.7", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_8" },
  { title: "Chainsaw Man", genre: "Action / Horror", chapter: "Ch. 186", rating: "4.9", status: "Ongoing", type: "Manga", badge: "hot", seed: "pg2_9" },
  { title: "Jujutsu Kaisen", genre: "Action / Supernatural", chapter: "Ch. 270", rating: "4.8", status: "Ongoing", type: "Manga", badge: "hot", seed: "pg2_10" },
  { title: "One Piece", genre: "Adventure / Action", chapter: "Ch. 1118", rating: "4.9", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_11" },
  { title: "Blue Lock", genre: "Sports / Soccer", chapter: "Ch. 290", rating: "4.8", status: "Ongoing", type: "Manga", badge: "hot", seed: "pg2_12" },
  { title: "Berserk", genre: "Dark Fantasy / Manga", chapter: "Ch. 374", rating: "4.9", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_13" },
  { title: "Vagabond", genre: "Historical / Drama", chapter: "Ch. 327", rating: "4.9", status: "Hiatus", type: "Manga", badge: "ongoing", seed: "pg2_14" },
  { title: "Vinland Saga", genre: "Historical / Action", chapter: "Ch. 210", rating: "4.8", status: "Ongoing", type: "Manga", badge: "new", seed: "pg2_15" },
  { title: "Spy x Family", genre: "Comedy / Action", chapter: "Ch. 101", rating: "4.7", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_16" },
  { title: "Frieren", genre: "Fantasy / Slice of Life", chapter: "Ch. 127", rating: "4.9", status: "Ongoing", type: "Manga", badge: "new", seed: "pg2_17" },
  { title: "Dandadan", genre: "Sci-Fi / Comedy", chapter: "Ch. 182", rating: "4.8", status: "Ongoing", type: "Manga", badge: "new", seed: "pg2_18" },
  { title: "Kaiju No. 8", genre: "Action / Monster", chapter: "Ch. 115", rating: "4.7", status: "Ongoing", type: "Manga", badge: "new", seed: "pg2_19" },
  { title: "Oshi No Ko", genre: "Drama / Idol", chapter: "Ch. 162", rating: "4.8", status: "Ongoing", type: "Manga", badge: "new", seed: "pg2_20" },
  { title: "Kingdom", genre: "Historical / War", chapter: "Ch. 802", rating: "4.7", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_21" },
  { title: "Leveling with the Gods", genre: "Fantasy / Manhwa", chapter: "Ch. 130", rating: "4.8", status: "Ongoing", type: "Manhwa", badge: "hot", seed: "pg2_22" },
  { title: "Mashle", genre: "Comedy / Fantasy", chapter: "Ch. 163", rating: "4.7", status: "Completed", type: "Manga", badge: "completed", seed: "pg2_23" },
  { title: "Tokyo Revengers", genre: "Action / Time Travel", chapter: "Ch. 278", rating: "4.5", status: "Completed", type: "Manga", badge: "completed", seed: "pg2_24" },
  { title: "Black Clover", genre: "Fantasy / Magic", chapter: "Ch. 372", rating: "4.6", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_25" },
  { title: "My Hero Academia", genre: "Superhero / Action", chapter: "Ch. 430", rating: "4.6", status: "Completed", type: "Manga", badge: "completed", seed: "pg2_26" },
  { title: "Wind Breaker", genre: "Sports / Drama", chapter: "Ch. 480", rating: "4.6", status: "Ongoing", type: "Manhwa", badge: "ongoing", seed: "pg2_27" },
  { title: "Hell's Paradise", genre: "Action / Horror", chapter: "Ch. 127", rating: "4.7", status: "Completed", type: "Manga", badge: "completed", seed: "pg2_28" },
  { title: "Dungeon Reset", genre: "Fantasy / Comedy", chapter: "Ch. 265", rating: "4.5", status: "Ongoing", type: "Manga", badge: "ongoing", seed: "pg2_29" },
  { title: "Reincarnator", genre: "Fantasy / Isekai", chapter: "Ch. 460", rating: "4.5", status: "Completed", type: "Manhwa", badge: "completed", seed: "pg2_30" },
];

const catalogImages = {
  "Solo Leveling": "https://sm.ign.com/ign_ap/screenshot/default/solo-leveling-vol-1-comic_wzh9.jpg",
  "Omniscient Reader's Viewpoint": "https://th.bing.com/th/id/OIP.qs7TZ0Z9LCYo7-BXcJNGDAHaKe?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Tower of God": "https://static0.gamerantimages.com/wordpress/wp-content/uploads/sharedimages/2024/04/tower-of-god.jpg",
  "Nano Machine": "https://th.bing.com/th/id/OIP.9lJKhmrUNk9iPpvdhei8cAHaLC?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Murim Login": "https://tse3.mm.bing.net/th/id/OIP.yZRHsD1A9facPRCc6PdNvAHaJ_?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Second Life Ranker": "https://us-a.tapas.io/sa/8c/97cf3721-5f5a-4ddc-8c45-e82047a998e4_z.jpg",
  "Weak Hero": "https://tse3.mm.bing.net/th/id/OIP.wupBPmghYh5K9xcf29XIdAHaKX?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Eleceed": "https://th.bing.com/th/id/OIP.b8nnmbx-P3CBGXuctThqPAHaKw?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Chainsaw Man": "https://tse4.mm.bing.net/th/id/OIP.-5_HX9y5Q72VvIq2hVaS8QHaLo?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Jujutsu Kaisen": "https://tse4.mm.bing.net/th/id/OIP.CNkOn0KCm6zzt84W66J1UgHaKi?rs=1&pid=ImgDetMain&o=7&rm=3",
  "One Piece": "https://m.media-amazon.com/images/I/91gcgs1voAL.jpg",
  "Blue Lock": "https://tse4.mm.bing.net/th/id/OIP.zi3DEzGdtpPiC9FE4hWLMgHaKl?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Berserk": "https://th.bing.com/th/id/OIP.JN_y8GfHneueUZUbkXzR-gHaKS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Vagabond": "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421577449/vagabond-vol-37-9781421577449_hr.jpg",
  "Vinland Saga": "https://th.bing.com/th/id/OIP.aDRHdrGpCs4iNcU8FxitPwHaKh?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Spy x Family": "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974739066/spy-x-family-family-portrait-9781974739066_hr.jpg",
  "Frieren": "https://tse1.mm.bing.net/th/id/OIP.fw_I70z3JjzwT71aTGUAcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Dandadan": "https://cdn.kobo.com/book-images/70d57f3e-ec7a-42f5-a745-6e14eafaf541/1200/1200/False/dandadan-vol-6.jpg",
  "Kaiju No. 8": "https://tse2.mm.bing.net/th/id/OIP.V9XUayFe1wRIJr2znlyZ4AHaKk?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Oshi No Ko": "https://th.bing.com/th/id/OIP.7UK0G0VlyhXtsW2OWNdvOQHaNK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Kingdom": "https://tse2.mm.bing.net/th/id/OIP.CzjOOEj8oCUOZL7dkhs_QwHaKg?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Leveling with the Gods": "https://tse1.mm.bing.net/th/id/OIP.1KuNrMCzyQRxzLOSvJgFBAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Mashle": "https://tse4.mm.bing.net/th/id/OIP.TeHgudMTQd-bqw7KphlTqgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Tokyo Revengers": "https://tse3.mm.bing.net/th/id/OIP._Zs6GV0yJM3ua-Helb5JoQHaLJ?w=997&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Black Clover": "https://th.bing.com/th/id/OIP.lDbWOjA3_Y0AGAxQqF8aKQHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "My Hero Academia": "https://th.bing.com/th/id/OIP.N-yLuXijQjx-He3W9fgvoQHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Wind Breaker": "https://i.pinimg.com/736x/4a/c6/f7/4ac6f78f6fb49789a8b4c86f6bbbf166.jpg",
  "Hell's Paradise": "https://th.bing.com/th/id/OIP.I6ksnzM8G1zx5QdPVa0Q2gHaK1?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  "Dungeon Reset": "https://tse3.mm.bing.net/th/id/OIP.l0B3X7uBztCsmqcHUYsizwHaKm?rs=1&pid=ImgDetMain&o=7&rm=3",
  "Reincarnator": "https://th.bing.com/th/id/OIP.zIlNgJQm2aFwYrb4QctgpwAAAA?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
};

const topRated = [
  { title: "Berserk", sub: "4.99 ★ • Dark Fantasy", seed: "tr_br1" },
  { title: "Vagabond", sub: "4.98 ★ • Historical", seed: "tr_va2" },
  { title: "Frieren", sub: "4.97 ★ • Fantasy", seed: "tr_fr3" },
  { title: "Solo Leveling", sub: "4.96 ★ • Action", seed: "tr_sl4" },
  { title: "One Piece", sub: "4.95 ★ • Adventure", seed: "tr_op5" },
];

let currentView = 'grid';
let filteredCatalog = [...catalogData];

const navSearch = document.getElementById('navSearch');
const titleSearch = document.getElementById('titleSearch');
const typeFilter = document.getElementById('typeFilter');
const statusFilter = document.getElementById('statusFilter');
const sortFilter = document.getElementById('sortFilter');
const sortFilterSide = document.getElementById('sortFilterSide');
const ratingFilter = document.getElementById('ratingFilter');
const genreInputs = Array.from(document.querySelectorAll('.genre-check input'));
const filterBtn = document.getElementById('filterBtn');
const resetBtn = document.getElementById('resetBtn');
const bookmarkBtn = document.getElementById('bookmarkBtn');
const newsletterGo = document.getElementById('newsletterGo');
const resultsCountRange = document.querySelector('.results-count strong:first-of-type');
const resultsCountTotal = document.querySelector('.results-count strong:last-of-type');

function parseChapter(chapter = '') {
  const value = parseFloat(chapter.replace(/[^0-9.]/g, ''));
  return Number.isNaN(value) ? 0 : value;
}

function updateResults(total) {
  resultsCountRange.textContent = `1–${Math.min(total, 30)}`;
  resultsCountTotal.textContent = total;
}

function badgeClass(b) {
  return { ongoing: 'badge-ongoing', completed: 'badge-completed', new: 'badge-new', hot: 'badge-hot' }[b] || 'badge-ongoing';
}

function badgeLabel(b) {
  return { ongoing: 'Ongoing', completed: 'Done', new: 'New', hot: 'HOT' }[b] || b;
}

function applyFilter() {
  const query = `${navSearch.value} ${titleSearch.value}`.trim().toLowerCase();
  const selectedGenres = genreInputs.filter(i => i.checked).map(i => i.value);

  filteredCatalog = catalogData.filter(item => {
    if (typeFilter.value !== 'All Types' && item.type !== typeFilter.value.replace(/ \(.*\)/, '')) return false;
    if (statusFilter.value !== 'All Status' && item.status !== statusFilter.value) return false;
    if (ratingFilter.value !== 'Any' && parseFloat(item.rating) < parseFloat(ratingFilter.value)) return false;
    if (selectedGenres.length && !selectedGenres.some(genre => item.genre.includes(genre))) return false;
    if (query) {
      const text = `${item.title} ${item.genre} ${item.status}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  if (sortFilter.value === 'Top Rated') {
    filteredCatalog.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
  } else if (sortFilter.value === 'A–Z') {
    filteredCatalog.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortFilter.value === 'New Added') {
    filteredCatalog.sort((a, b) => {
      const aNew = a.badge === 'new' ? 1 : 0;
      const bNew = b.badge === 'new' ? 1 : 0;
      if (aNew !== bNew) return bNew - aNew;
      return parseChapter(b.chapter) - parseChapter(a.chapter);
    });
  } else {
    filteredCatalog.sort((a, b) => parseChapter(b.chapter) - parseChapter(a.chapter));
  }

  updateResults(filteredCatalog.length);
  currentView === 'list' ? renderList() : renderGrid();
}

function renderGrid() {
  const container = document.getElementById('catalogContainer');
  container.className = 'browse-grid';

  if (!filteredCatalog.length) {
    container.innerHTML = '<div class="no-results">No series found.</div>';
    return;
  }

  container.innerHTML = filteredCatalog.map(m => `
    <div class="browse-card">
      <div class="browse-thumb">
        <img src="${catalogImages[m.title] || `https://picsum.photos/seed/${m.seed}/150/225`}" alt="${m.title}" loading="lazy"/>
        <span class="browse-badge ${badgeClass(m.badge)}">${badgeLabel(m.badge)}</span>
        <div class="browse-overlay">
          <div class="browse-rating">★ ${m.rating}</div>
          <div class="browse-ch">${m.chapter}</div>
        </div>
      </div>
      <div class="browse-name">${m.title}</div>
      <div class="browse-chapter">${m.chapter}${m.badge === 'new' ? ' • New' : ''}</div>
      <div class="browse-genre">${m.genre}</div>
    </div>
  `).join('');
}

function renderList() {
  const container = document.getElementById('catalogContainer');
  container.className = 'browse-list';

  if (!filteredCatalog.length) {
    container.innerHTML = '<div class="no-results">No series found.</div>';
    return;
  }

  container.innerHTML = filteredCatalog.map(m => `
    <div class="list-card">
      <div class="list-thumb">
        <img src="${catalogImages[m.title] || `https://picsum.photos/seed/${m.seed}/52/74`}" alt="${m.title}" loading="lazy"/>
      </div>
      <div class="list-info">
        <div class="list-title">${m.title}</div>
        <div class="list-sub">${m.genre} • ${m.status}</div>
        <div class="list-chapter">${m.chapter}${m.badge === 'new' ? ' • New' : ''}</div>
        <div class="list-tags">
          ${m.genre.split(' / ').map(g => `<span class="list-tag">${g}</span>`).join('')}
          <span class="list-tag ${badgeClass(m.badge)}" style="color:#fff">${badgeLabel(m.badge)}</span>
        </div>
      </div>
      <div class="list-rating">★ ${m.rating}</div>
      <div class="list-ch">${m.chapter}</div>
    </div>
  `).join('');
}

function setView(v) {
  currentView = v;
  document.getElementById('gridBtn').classList.toggle('active', v === 'grid');
  document.getElementById('listBtn').classList.toggle('active', v === 'list');
  applyFilter();
}

function resetFilters() {
  typeFilter.value = 'All Types';
  statusFilter.value = 'All Status';
  sortFilter.value = 'Latest Update';
  sortFilterSide.value = 'Latest Update';
  ratingFilter.value = 'Any';
  navSearch.value = '';
  titleSearch.value = '';
  genreInputs.forEach(i => i.checked = true);
  applyFilter();
}

function initHashFilter() {
  const hash = location.hash.replace('#', '');
  if (!hash) return;
  if (['Manga', 'Manhwa', 'Manhua'].includes(hash)) {
    typeFilter.value = hash === 'Manga' ? 'Manga (Japan)' : hash === 'Manhwa' ? 'Manhwa (Korea)' : 'Manhua (China)';
  } else {
    genreInputs.forEach(i => i.checked = i.value === hash);
  }
}

function syncSort() {
  sortFilterSide.value = sortFilter.value;
}

const topRatedList = document.getElementById('topRatedList');
topRated.forEach((m, i) => {
  const el = document.createElement('div');
  el.className = 'top-rated-item';
  el.innerHTML = `
    <div class="top-rated-thumb">
      <img src="${catalogImages[m.title] || `https://picsum.photos/seed/${m.seed}/38/54`}" alt="${m.title}" loading="lazy"/>
    </div>
    <div class="top-rated-info">
      <div class="top-rated-title">${m.title}</div>
      <div class="top-rated-meta">${m.sub}</div>
    </div>
    <div class="top-rated-score">#${i + 1}</div>
  `;
  topRatedList.appendChild(el);
});

bookmarkBtn.addEventListener('click', () => navSearch.focus());
filterBtn.addEventListener('click', applyFilter);
resetBtn.addEventListener('click', resetFilters);
newsletterGo.addEventListener('click', () => { location.href = 'mailto:support@mangaverse.com'; });
navSearch.addEventListener('input', applyFilter);
titleSearch.addEventListener('input', applyFilter);
genreInputs.forEach(i => {
  i.addEventListener('change', function() {
    if (this.checked) {
      genreInputs.forEach(other => { if (other !== this) other.checked = false; });
    }
    applyFilter();
  });
});
sortFilter.addEventListener('change', () => { syncSort(); applyFilter(); });
sortFilterSide.addEventListener('change', () => { sortFilter.value = sortFilterSide.value; applyFilter(); });

initHashFilter();
applyFilter();