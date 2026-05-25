const trendingManga = [
  { title: "Solo Leveling", genre: "Action / Fantasy", chapter: "Ch. 200", rating: "4.9", badge: "HOT", image: "https://sm.ign.com/ign_ap/screenshot/default/solo-leveling-vol-1-comic_wzh9.jpg" },
  { title: "Omniscient Reader", genre: "Isekai / Action", chapter: "Ch. 180", rating: "4.8", badge: "NEW", image: "https://th.bing.com/th/id/OIP.qs7TZ0Z9LCYo7-BXcJNGDAHaKe?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Tower of God", genre: "Fantasy / Adventure", chapter: "Ch. 618", rating: "4.7", badge: "", image: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/sharedimages/2024/04/tower-of-god.jpg" },
  { title: "Nano Machine", genre: "Martial Arts", chapter: "Ch. 230", rating: "4.8", badge: "HOT", image: "https://th.bing.com/th/id/OIP.9lJKhmrUNk9iPpvdhei8cAHaLC?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Murim Login", genre: "Action / Manhwa", chapter: "Ch. 172", rating: "4.6", badge: "", image: "https://tse3.mm.bing.net/th/id/OIP.yZRHsD1A9facPRCc6PdNvAHaJ_?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Reincarnator", genre: "Fantasy / Isekai", chapter: "Ch. 460", rating: "4.5", badge: "", image: "https://th.bing.com/th/id/OIP.zIlNgJQm2aFwYrb4QctgpwAAAA?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Second Life Ranker", genre: "Action / RPG", chapter: "Ch. 165", rating: "4.7", badge: "HOT", image: "https://us-a.tapas.io/sa/8c/97cf3721-5f5a-4ddc-8c45-e82047a998e4_z.jpg" },
  { title: "Wind Breaker", genre: "Sports / Drama", chapter: "Ch. 480", rating: "4.6", badge: "NEW", image: "https://i.pinimg.com/736x/4a/c6/f7/4ac6f78f6fb49789a8b4c86f6bbbf166.jpg" },
  { title: "Weak Hero", genre: "Action / School", chapter: "Ch. 280", rating: "4.8", badge: "", image: "https://tse3.mm.bing.net/th/id/OIP.wupBPmghYh5K9xcf29XIdAHaKX?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Eleceed", genre: "Action / Comedy", chapter: "Ch. 290", rating: "4.7", badge: "", image: "https://th.bing.com/th/id/OIP.b8nnmbx-P3CBGXuctThqPAHaKw?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Dungeon Reset", genre: "Fantasy / Comedy", chapter: "Ch. 265", rating: "4.5", badge: "", image: "https://tse3.mm.bing.net/th/id/OIP.l0B3X7uBztCsmqcHUYsizwHaKm?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Leveling with the Gods", genre: "Fantasy / Manhwa", chapter: "Ch. 130", rating: "4.8", badge: "HOT", image: "https://tse1.mm.bing.net/th/id/OIP.1KuNrMCzyQRxzLOSvJgFBAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
];

const latestManga = [
  { title: "Chainsaw Man", genre: "Action / Horror", chapter: "Ch. 186", time: "2h ago", image: "https://tse4.mm.bing.net/th/id/OIP.-5_HX9y5Q72VvIq2hVaS8QHaLo?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Jujutsu Kaisen", genre: "Action / Supernatural", chapter: "Ch. 270", time: "4h ago", image: "https://tse4.mm.bing.net/th/id/OIP.CNkOn0KCm6zzt84W66J1UgHaKi?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "One Piece", genre: "Adventure / Action", chapter: "Ch. 1118", time: "6h ago", image: "https://m.media-amazon.com/images/I/91gcgs1voAL.jpg" },
  { title: "My Hero Academia", genre: "Superhero / Action", chapter: "Ch. 430", time: "8h ago", image: "https://th.bing.com/th/id/OIP.N-yLuXijQjx-He3W9fgvoQHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Black Clover", genre: "Fantasy / Magic", chapter: "Ch. 372", time: "10h ago", image: "https://th.bing.com/th/id/OIP.lDbWOjA3_Y0AGAxQqF8aKQHaLH?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Bleach", genre: "Action / Supernatural", chapter: "Ch. 686", time: "12h ago", image: "https://th.bing.com/th/id/OIP.7PmbPJA4I-2dRwweZbGijQHaLs?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Boruto", genre: "Ninja / Action", chapter: "Ch. 12", time: "1d ago", image: "https://tse3.mm.bing.net/th/id/OIP.TltXLHgPThfBM98-ZBKjvAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Vinland Saga", genre: "Historical / Action", chapter: "Ch. 210", time: "1d ago", image: "https://th.bing.com/th/id/OIP.aDRHdrGpCs4iNcU8FxitPwHaKh?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Berserk", genre: "Dark Fantasy", chapter: "Ch. 374", time: "2d ago", image: "https://th.bing.com/th/id/OIP.JN_y8GfHneueUZUbkXzR-gHaKS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Vagabond", genre: "Historical / Drama", chapter: "Ch. 327", time: "2d ago", image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421577449/vagabond-vol-37-9781421577449_hr.jpg" },
  { title: "Kingdom", genre: "Historical / War", chapter: "Ch. 802", time: "3d ago", image: "https://tse2.mm.bing.net/th/id/OIP.CzjOOEj8oCUOZL7dkhs_QwHaKg?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Blue Lock", genre: "Sports / Soccer", chapter: "Ch. 290", time: "3d ago", image: "https://tse4.mm.bing.net/th/id/OIP.zi3DEzGdtpPiC9FE4hWLMgHaKl?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Spy x Family", genre: "Comedy / Action", chapter: "Ch. 101", time: "4d ago", image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974739066/spy-x-family-family-portrait-9781974739066_hr.jpg" },
  { title: "Dandadan", genre: "Sci-Fi / Comedy", chapter: "Ch. 182", time: "4d ago", image: "https://cdn.kobo.com/book-images/70d57f3e-ec7a-42f5-a745-6e14eafaf541/1200/1200/False/dandadan-vol-6.jpg" },
  { title: "Kaiju No. 8", genre: "Action / Monster", chapter: "Ch. 115", time: "5d ago", image: "https://tse2.mm.bing.net/th/id/OIP.V9XUayFe1wRIJr2znlyZ4AHaKk?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Frieren", genre: "Fantasy / Slice of Life", chapter: "Ch. 127", time: "5d ago", image: "https://tse1.mm.bing.net/th/id/OIP.fw_I70z3JjzwT71aTGUAcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Oshi No Ko", genre: "Drama / Idol", chapter: "Ch. 162", time: "6d ago", image: "https://th.bing.com/th/id/OIP.7UK0G0VlyhXtsW2OWNdvOQHaNK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Hell's Paradise", genre: "Action / Horror", chapter: "Ch. 127", time: "1w ago", image: "https://th.bing.com/th/id/OIP.I6ksnzM8G1zx5QdPVa0Q2gHaK1?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Mashle", genre: "Comedy / Fantasy", chapter: "Ch. 163", time: "1w ago", image: "https://tse4.mm.bing.net/th/id/OIP.TeHgudMTQd-bqw7KphlTqgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { title: "Tokyo Revengers", genre: "Action / Time Travel", chapter: "Ch. 278", time: "1w ago", image: "https://tse3.mm.bing.net/th/id/OIP._Zs6GV0yJM3ua-Helb5JoQHaLJ?w=997&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3" },
];

const rankImages = {
  soloLeveling: "https://sm.ign.com/ign_ap/screenshot/default/solo-leveling-vol-1-comic_wzh9.jpg",
  omniscientReader: "https://th.bing.com/th/id/OIP.qs7TZ0Z9LCYo7-BXcJNGDAHaKe?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  chainsawMan: "https://tse4.mm.bing.net/th/id/OIP.-5_HX9y5Q72VvIq2hVaS8QHaLo?rs=1&pid=ImgDetMain&o=7&rm=3",
  nanoMachine: "https://th.bing.com/th/id/OIP.9lJKhmrUNk9iPpvdhei8cAHaLC?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  towerOfGod: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/sharedimages/2024/04/tower-of-god.jpg",
  onePiece: "https://m.media-amazon.com/images/I/91gcgs1voAL.jpg",
  jujutsuKaisen: "https://tse4.mm.bing.net/th/id/OIP.CNkOn0KCm6zzt84W66J1UgHaKi?rs=1&pid=ImgDetMain&o=7&rm=3",
  berserk: "https://th.bing.com/th/id/OIP.JN_y8GfHneueUZUbkXzR-gHaKS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  weakHero: "https://tse3.mm.bing.net/th/id/OIP.wupBPmghYh5K9xcf29XIdAHaKX?rs=1&pid=ImgDetMain&o=7&rm=3",
  blueLock: "https://tse4.mm.bing.net/th/id/OIP.zi3DEzGdtpPiC9FE4hWLMgHaKl?rs=1&pid=ImgDetMain&o=7&rm=3",
  vinlandSaga: "https://th.bing.com/th/id/OIP.aDRHdrGpCs4iNcU8FxitPwHaKh?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  kingdom: "https://tse2.mm.bing.net/th/id/OIP.CzjOOEj8oCUOZL7dkhs_QwHaKg?rs=1&pid=ImgDetMain&o=7&rm=3",
  frieren: "https://tse1.mm.bing.net/th/id/OIP.fw_I70z3JjzwT71aTGUAcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
  spyxFamily: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781974739066/spy-x-family-family-portrait-9781974739066_hr.jpg",
  berserkMonth: "https://th.bing.com/th/id/OIP.JN_y8GfHneueUZUbkXzR-gHaKS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  vagabond: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421577449/vagabond-vol-37-9781421577449_hr.jpg",
  soloLevelingMonth: "https://sm.ign.com/ign_ap/screenshot/default/solo-leveling-vol-1-comic_wzh9.jpg",
  chainsawManMonth: "https://tse4.mm.bing.net/th/id/OIP.-5_HX9y5Q72VvIq2hVaS8QHaLo?rs=1&pid=ImgDetMain&o=7&rm=3",
  omniscientReaderMonth: "https://th.bing.com/th/id/OIP.qs7TZ0Z9LCYo7-BXcJNGDAHaKe?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  jujutsuKaisenMonth: "https://tse4.mm.bing.net/th/id/OIP.CNkOn0KCm6zzt84W66J1UgHaKi?rs=1&pid=ImgDetMain&o=7&rm=3",
  frierenMonth: "https://tse1.mm.bing.net/th/id/OIP.fw_I70z3JjzwT71aTGUAcQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
};

const rankData = {
  day: [
    { title: "Solo Leveling", sub: "Action • Manhwa", score: "99.2", change: "up", arrow: "▲ 1", seed: "rsl1", imageKey: "soloLeveling" },
    { title: "Omniscient Reader", sub: "Isekai • Manhwa", score: "98.7", change: "same", arrow: "—", seed: "ror2", imageKey: "omniscientReader" },
    { title: "Chainsaw Man", sub: "Action • Manga", score: "97.4", change: "up", arrow: "▲ 3", seed: "rcm3", imageKey: "chainsawMan" },
    { title: "Nano Machine", sub: "Martial Arts • Manhwa", score: "96.8", change: "down", arrow: "▼ 1", seed: "rnm4", imageKey: "nanoMachine" },
    { title: "Tower of God", sub: "Fantasy • Manhwa", score: "95.3", change: "up", arrow: "▲ 2", seed: "rtog5", imageKey: "towerOfGod" },
    { title: "One Piece", sub: "Adventure • Manga", score: "94.1", change: "same", arrow: "—", seed: "rop6", imageKey: "onePiece" },
    { title: "Jujutsu Kaisen", sub: "Action • Manga", score: "93.7", change: "down", arrow: "▼ 2", seed: "rjjk7", imageKey: "jujutsuKaisen" },
    { title: "Berserk", sub: "Dark Fantasy • Manga", score: "92.9", change: "up", arrow: "▲ 5", seed: "rbr8", imageKey: "berserk" },
    { title: "Weak Hero", sub: "Action • Manhwa", score: "91.5", change: "up", arrow: "▲ 1", seed: "rwh9", imageKey: "weakHero" },
    { title: "Blue Lock", sub: "Sports • Manga", score: "90.8", change: "down", arrow: "▼ 3", seed: "rbl10", imageKey: "blueLock" },
  ],
  week: [
    { title: "Omniscient Reader", sub: "Isekai • Manhwa", score: "99.1", change: "up", arrow: "▲ 2", seed: "worw1", imageKey: "omniscientReader" },
    { title: "Solo Leveling", sub: "Action • Manhwa", score: "98.9", change: "down", arrow: "▼ 1", seed: "wsl2", imageKey: "soloLeveling" },
    { title: "Nano Machine", sub: "Martial Arts • Manhwa", score: "97.2", change: "up", arrow: "▲ 1", seed: "wnm3", imageKey: "nanoMachine" },
    { title: "Chainsaw Man", sub: "Action • Manga", score: "96.5", change: "up", arrow: "▲ 2", seed: "wcm4", imageKey: "chainsawMan" },
    { title: "Vinland Saga", sub: "Historical • Manga", score: "95.0", change: "same", arrow: "—", seed: "wvs5", imageKey: "vinlandSaga" },
    { title: "Kingdom", sub: "Historical • Manga", score: "94.3", change: "up", arrow: "▲ 4", seed: "wki6", imageKey: "kingdom" },
    { title: "One Piece", sub: "Adventure • Manga", score: "93.8", change: "down", arrow: "▼ 1", seed: "wop7", imageKey: "onePiece" },
    { title: "Frieren", sub: "Fantasy • Manga", score: "92.7", change: "up", arrow: "▲ 3", seed: "wfr8", imageKey: "frieren" },
    { title: "Blue Lock", sub: "Sports • Manga", score: "91.9", change: "same", arrow: "—", seed: "wbl9", imageKey: "blueLock" },
    { title: "Spy x Family", sub: "Comedy • Manga", score: "91.2", change: "down", arrow: "▼ 2", seed: "wsxf10", imageKey: "spyxFamily" },
  ],
  month: [
    { title: "Berserk", sub: "Dark Fantasy • Manga", score: "99.8", change: "same", arrow: "—", seed: "mbr1", imageKey: "berserkMonth" },
    { title: "Vagabond", sub: "Historical • Manga", score: "99.5", change: "same", arrow: "—", seed: "mva2", imageKey: "vagabond" },
    { title: "One Piece", sub: "Adventure • Manga", score: "99.0", change: "up", arrow: "▲ 1", seed: "mop3", imageKey: "onePiece" },
    { title: "Solo Leveling", sub: "Action • Manhwa", score: "98.6", change: "down", arrow: "▼ 1", seed: "msl4", imageKey: "soloLevelingMonth" },
    { title: "Vinland Saga", sub: "Historical • Manga", score: "98.1", change: "up", arrow: "▲ 2", seed: "mvs5", imageKey: "vinlandSaga" },
    { title: "Kingdom", sub: "Historical • Manga", score: "97.4", change: "up", arrow: "▲ 1", seed: "mki6", imageKey: "kingdom" },
    { title: "Chainsaw Man", sub: "Action • Manga", score: "96.9", change: "down", arrow: "▼ 2", seed: "mcm7", imageKey: "chainsawMan" },
    { title: "Omniscient Reader", sub: "Isekai • Manhwa", score: "96.3", change: "up", arrow: "▲ 3", seed: "mor8", imageKey: "omniscientReader" },
    { title: "Jujutsu Kaisen", sub: "Action • Manga", score: "95.7", change: "same", arrow: "—", seed: "mjjk9", imageKey: "jujutsuKaisen" },
    { title: "Frieren", sub: "Fantasy • Manga", score: "95.0", change: "up", arrow: "▲ 2", seed: "mfr10", imageKey: "frierenMonth" },
  ],
};

const genrePills = Array.from(document.querySelectorAll('.genre-pill'));
const searchInput = document.getElementById('navSearch');
const searchBtn = document.getElementById('searchBtn');
const trendingTrack = document.getElementById('trendingTrack');
const latestGrid = document.getElementById('latestGrid');

function renderTrending(list) {
  trendingTrack.innerHTML = list.map((m, i) => `
    <div class="manga-card">
      <div class="manga-thumb">
        <img src="${m.image}" alt="${m.title}" loading="lazy"/>
        ${m.badge ? `<span class="manga-badge">${m.badge}</span>` : ''}
        <span class="manga-rank">${i + 1}</span>
        <div class="manga-overlay">
          <div class="manga-rating">★ ${m.rating}</div>
        </div>
      </div>
      <div class="manga-name">${m.title}</div>
      <div class="manga-chapter">${m.chapter}</div>
      <div class="manga-meta">${m.genre}</div>
    </div>
  `).join('');
}

function renderLatest(list) {
  latestGrid.innerHTML = list.map(m => `
    <div class="latest-card">
      <div class="latest-thumb">
        <img src="${m.image || `https://picsum.photos/seed/${m.seed}/140/210`}" alt="${m.title}" loading="lazy"/>
        <span class="latest-badge">NEW</span>
        <div class="latest-overlay">
          <div class="latest-ch">${m.chapter}</div>
          <div class="latest-time">${m.time}</div>
        </div>
      </div>
      <div class="latest-name">${m.title}</div>
      <div class="latest-chapter">${m.chapter}</div>
      <div class="latest-genre">${m.genre}</div>
    </div>
  `).join('');
}

function getActiveGenre() {
  const active = genrePills.find(p => p.classList.contains('active'));
  return active ? active.textContent.trim() : 'All';
}

function filterData() {
  const query = searchInput.value.trim().toLowerCase();
  const active = getActiveGenre();
  const allTrending = trendingManga.filter(m => (active === 'All' || m.genre.includes(active)) && (!query || `${m.title} ${m.genre}`.toLowerCase().includes(query)));
  const allLatest = latestManga.filter(m => (active === 'All' || m.genre.includes(active)) && (!query || `${m.title} ${m.genre}`.toLowerCase().includes(query)));
  renderTrending(allTrending);
  renderLatest(allLatest);
}

genrePills.forEach(p => {
  p.addEventListener('click', () => {
    genrePills.forEach(x => x.classList.remove('active'));
    p.classList.add('active');
    filterData();
  });
});

searchBtn.addEventListener('click', () => {
  searchInput.focus();
  filterData();
});
searchInput.addEventListener('input', filterData);

function renderRank(panel, data) {
  const el = document.getElementById(`panel-${panel}`);
  el.innerHTML = data.map((m, i) => `
    <div class="rank-item">
      <div class="rank-num ${i < 3 ? 'top3' : ''}">${i + 1}</div>
      <div class="rank-thumb">
        <img src="${rankImages[m.imageKey] || `https://picsum.photos/seed/${m.seed}/44/62`}" alt="${m.title}" loading="lazy"/>
      </div>
      <div class="rank-info">
        <div class="rank-title">${m.title}</div>
        <div class="rank-sub">${m.sub}</div>
      </div>
      <div class="rank-score">${m.score}</div>
      <div class="rank-change ${m.change}">${m.arrow}</div>
    </div>
  `).join('');
}

renderTrending(trendingManga);
renderLatest(latestManga);
renderRank('day', rankData.day);
renderRank('week', rankData.week);
renderRank('month', rankData.month);
  // ── TABS ──
  function switchTab(panel, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.ranking-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`panel-${panel}`).classList.add('active');
  }
 
  // ── GENRE PILLS ──
  document.querySelectorAll('.genre-pill').forEach(p => {
    p.addEventListener('click', function() {
      document.querySelectorAll('.genre-pill').forEach(x => x.classList.remove('active'));
      this.classList.add('active');
    });
  });
 