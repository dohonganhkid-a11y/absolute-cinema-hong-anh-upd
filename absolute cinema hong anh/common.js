/* common.js — dữ liệu & tiện ích dùng chung cho index.html, info.html, watch.html, ... */
(function (w) {
  'use strict';

  // Video demo mặc định. Muốn phim nào có video riêng, thêm trường `video` (link .mp4 hoặc link YouTube) vào phim đó.
  const DEMO_VIDEO = 'https://www.w3schools.com/html/mov_bbb.mp4';

  const FALLBACK_POSTER =
    'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><rect width="100%" height="100%" fill="#1d212d"/><text x="50%" y="50%" fill="#adb5bd" font-size="22" text-anchor="middle" font-family="sans-serif">Không có poster</text></svg>'
    );

  const MOVIES = [
    { id: 'dark-knight', title: 'Kỵ Sĩ Bóng Đêm', year: '2008', genre: 'Hành động', vote_average: 9.1, category: 'top_rated', overview: 'Batman đối đầu Joker, kẻ gieo rắc hỗn loạn khắp thành phố Gotham.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrAReGoZbxyANnMSKNFgqkTHSgd2dKQwOdhQQfJhYhXmQKVyLuGWWqPllTPjerTCDetiySrQoEs1YH-ut16kq_6rQBtYxAz4QstwSgkdQePvd64Wh_3zPM9QR5WjoqKNe0PgROWCJrmVgaDG9BiPPckUYUWKzkgAvFAaaK-wJSzbE2LnDbjUzQWKKqLiW5Qn7YdSxxN0l1r-zwgan2ppSc5ix3JRuOUX1AnDtzyHFf2EmdFMMjD1tcmGeiOVcog' },
    { id: 'vung-dat-quy-du', title: 'Vùng Đất Quỷ Dữ', year: '2025', genre: 'Kinh dị', vote_average: 7.4, category: 'popular', overview: 'Một nhóm người bị cuốn vào vùng đất bị nguyền rủa, nơi mọi bí mật đều có giá phải trả.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrCYM8wAFSavbL4_INxWAQP9G9xQfXj9S3O7QWuLNqg_g0ECbheCvJdgs4cxvC8l3LZy1BEY10nuO5hLkFsTmwW303BbOj8Ha8JDIQbmftf9iRJDDFWzqjVNs8fY2-QZOQyUVAL3mIHZTBqr1TdlGAyb6OznxJ96Yag1fOm-P2OQywbURY0eaFwn-JpH_g1SvgNq0NFVcenEGP_icA__-xjcanVWf1r0pu1oCSGzxnM4XA2BELZsslWO2y38hf4XICQ' },
    { id: 'fight-club', title: 'Sàn Đấu Sinh Tử', year: '1999', genre: 'Tâm lý', vote_average: 8.8, category: 'top_rated', overview: 'Một nhân viên văn phòng mất ngủ lập câu lạc bộ đấu tay đôi cùng người đàn ông bí ẩn.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrDtQplrbNH5i_6i0-Rs_eCk4OomZx94XLaGanEGwAYNI8NqhTBiNgEvI5ypFqu8i7eyqk8nrazFZJ6jFNBuD_XHej4IGryvHAe8-GMNtyW1H_5_rWhXytUHNX_aou6u_-xTYIbTHl74JPIOxJF6zh2itM0wtHlAynYWAPaJDYj8q02hpjKjHj5geN1ooGj-im05jN-E4NkU115rO3IjUxcqsBXtSL6teMFVBd8GM-k0fabFkLNJd_LAtsrqfQ' },
    { id: 'shawshank', title: 'Nhà Tù Shawshank', year: '1994', genre: 'Chính kịch', vote_average: 9.3, category: 'top_rated', overview: 'Hai tù nhân kết bạn suốt nhiều năm trong nhà tù Shawshank và tìm thấy hy vọng giữa nghịch cảnh.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrCwnSxkw5p9n4vWWrbieDWjFg14IzGHRqZLjLsZGVIcqPfLs9VOvxBM-0jN0fQJn-dH6jfHLftzxEMt2IadwA0Pj7KTdAnmFN_EQNjofhabdlaQX2_Ow0z6AOt_2VW_bPp8Jh5KhT47uD5x3zxvmVuReCuymbPMZGJOJ9aaqWY_oJ93eGBBwVL4BUqFX5Ps1OJTLl_yVRRPMWCn8siqFLzBUSNNHDFEqGmduvKcUmPUz8-y--L44veG4Kk' },
    { id: 'inception', title: 'Kẻ Đánh Cắp Giấc Mơ', year: '2010', genre: 'Viễn tưởng', vote_average: 8.8, category: 'top_rated', overview: 'Một tên trộm chuyên đánh cắp bí mật trong giấc mơ nhận nhiệm vụ cấy một ý tưởng vào tâm trí người khác.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrCSF-jY9FSSVY0tO5wCuLCfFPiMwUSaXObOdl5LeRZM_V_e3vGE_NsuOEPDAEnScV85COU_PZPGXdmTnKntR3_2PDu3Rl7q8Qx0Eeajg40kYcJBChMS-O2JJecNbPq74mlUef0jYUyXUX2hBGLOHb6j0ToOBS0bccIntZxd8xuEIOEHN29Ri2Xn__CzSUf_gTytMiwRVkOQ9ivUcZAXdNJqyVlUlhxP2_b91lRtpN6IItqJnWaFf6-v5T4o' },
    { id: 'co-hau-gai', title: 'Cô Hầu Gái', year: '2025', genre: 'Bí ẩn', vote_average: 6.7, category: 'popular', overview: 'Một cô gái nhận công việc hầu gái trong căn biệt thự giàu có và dần phát hiện những điều khuất tất.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrDMtXDcViRuQ08_t7v3QSahFVh3Kuu88MN0fOttBebBzVgJIXrJxUJe1ymzdGLuMbkdY6lTNO0NrhK8OszPPzPoxzih7w2oTyEzPyjVYSIN6aJaTJGkhjhWFM419_nQbxyLYEOI_CXCB8ksDe6o_Z5OCnlVA8nsxMcZ-rM7hwJG5Tu9E2gA3KRBF_nIYo5XY1FExQ2sa12H5j3cJnk6Da-iwRVX5eSQIJqwOPyM8MwBVnWIEh50grymo7rooA' },
    { id: 'squid-game-2', title: 'Squid Game: Mùa 2', year: '2024', genre: 'Sinh tồn', vote_average: 8.9, category: 'trending', overview: 'Ba năm sau khi giành chiến thắng tại trò chơi sinh tử, Seong Gi-hun quyết tâm quay trở lại đấu trường bí ẩn để vạch trần tổ chức đứng sau.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrD2dlpLKKJstHJaVI8FWnGt8XHVnE2KuPfTt45VeVoOHRXSocB03to1erlgDY6filjCOpE8O-i2csO3gu0GCPufYrFtYSowrZTMmSa18rmdVkbbffNYyZrNkVga9Hw1gHiTUYhTp4sorunvWeRXdS-zGtr0O82Hd3CI-I8db5LkODvHAt9FPts0jdTCNaTGmTvGzgwDd2orXhvj781ivl4GKpTNTtfR74gIOrNNwSxKc5bhx5Gwaw1cgK5S3D4' },
    { id: 'dune-2', title: 'Dune: Hành Tinh Cát 2', year: '2024', genre: 'Viễn tưởng', vote_average: 8.8, category: 'popular', overview: 'Paul Atreides hợp sức cùng Chani và người Fremen trong cuộc chiến báo thù những kẻ đã hủy hoại gia tộc.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrBiNp1l1L7XtsYhKGDnrEbzys-ygur7xfpn7kPD4cZRrJPaIg250YGoIN26jw7QHSp2g-kUwyvFZyPeZWn3ES2QE0AEXB-r-x2Hn0LEJn3JJxfMl7MKTxkCtArA-hUOrZgUrQH31VhEH5-1X-X2sVll74JGjukoc7amb64UTYW0eAMKSuZ5nn9ySnP9AXlg12f9VB12BPphEcFs0gpMZZEPLHGJ87HyC6nqeqhD7ECtygimoRCt55_F' },
    { id: 'arcane-2', title: 'Arcane: Mùa 2', year: '2024', genre: 'Hoạt hình', vote_average: 9.0, category: 'top_rated', overview: 'Cuộc xung đột giữa Piltover và Zaun leo thang đến đỉnh điểm khi hai chị em Vi và Jinx đối đầu định mệnh.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrDt6fO_B5pUH_Va-bZ8A7iQhuYi9KcTlq2548HJHdb2D8xw6YeZ7GPjVaK6eA_Rh5H7b-QXHmTrZmAZf3tllnM0Mhr9c5Z3Zogd-8LpZs4QGySJ4ojr4oGz5MnTg7yYYWbSkiVtuYH4S1uqAVeSLid5GFT1Ub1BVDpCiK6TMT5-qSBWsA-sMXSpN6cipr-pJV7Ws885XFYXVOkfnlEJBWixYoxfmFOtzb2uvKruLivqvR1QCEToXCBcqO4' },
    { id: 'mai', title: 'Mai', year: '2024', genre: 'Tâm lý', vote_average: 8.4, category: 'popular', overview: 'Câu chuyện sâu lắng về cuộc đời người phụ nữ tên Mai và những ngã rẽ tình cảm giữa thành phố nhộn nhịp.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrBRWWr5Mh8LIcJEJRnJJswhPOdcIIL8XirbN5j_dKG7_fjR4qKM3oZblP62Eukmi1sb7CPVpa7FGCTEfrLXXaLlC4xmdfy5vD-vgfBhXyOrtZFFfU8SV5W0009I3-2LmZWsxFsxwSRh8JZJDuM92qZBj0sPv4FeaZXe27wqEU_MMVtGE8qiwNAvvsN4YrecTxfe7WD2O36abvEp_6--7qcsFlpKE0xhzq7oE40vI8fMy8dTYyM' },
    { id: 'stranger-things', title: 'Stranger Things', year: '2022', genre: 'Kinh dị', vote_average: 8.7, category: 'trending', overview: 'Nhóm bạn ở thị trấn Hawkins tiếp tục đối mặt với thế giới Lộn Ngược đầy bí ẩn và nguy hiểm.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrC8yl7LKpgbM3uvI0BUcRIBI069FkeReTYgN4j4iZ314WKMwebZQqQfqFnKfmzsdpozS7GlZJqWTQ4PtzvF0D31XIJwTu-njh-hXVK81VItXn5m_T07seeA9RdPQiNx-S2whdaUhGLRjGQSrqdJ13HbJ-udKDZ6WD-wmFJZVqDPJF-NPGK1tjq62xeD9i_khTB3-5ntxf7uNQjJrM9ns3QgdsnmJUybcr_o4qETJUsA5aGkXiHE4iRRm8DETslasOOr' },
    { id: 'wednesday', title: 'Wednesday', year: '2022', genre: 'Kinh dị', vote_average: 8.1, category: 'popular', overview: 'Wednesday Addams theo học tại học viện Nevermore và điều tra chuỗi bí ẩn siêu nhiên.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrBncs0aCM5xsjJF-zvDplP26OjVZYKeL7IQNBumlcbEQHwz9RbD606B8xBzsvsuQo4mRxEQ8eXZCEKV1k68JvsVnphcHCh7swpis5NbbpS15UdqK64nSTzn6sE1ie2x4n1O-2cd5DksSv-EeA2U1DdLcUo0GeC8QqMtm_mbqelnEFcavUb4O0bvwJKadw6_Wx5ACzH1BNACJcBl5sGOqVh9mwY9nN0uFuVN6QT3IBcl8jiIgyCRP_ujMWi0' },
    { id: 'oppenheimer', title: 'Oppenheimer', year: '2023', genre: 'Chính kịch', vote_average: 8.9, category: 'top_rated', overview: 'Chân dung nhà vật lý J. Robert Oppenheimer và vai trò của ông trong dự án Manhattan.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrBUEN-YXDJ0ofmmzJqLcfzCwKdFSC2njyi2G2kV9F1HP0GDlHjZDbw6axqEREQZ8u-7zG3q3Q2uDfWGBlmTrAdpFR2k1oNS8jGSu9McohagtHabppA18fF9RP44sy4bWVvxyv4ulWhLo_HToQaTl8YGDAHyrY7fwdq4mynxiDHSfa65Gf1Het45S0U6q1nj3UaRcUvFGLGYmm2Ipd9o2KylhJvGmfEqK5LqXpwoVY4cxHdsZUfca6F9-5CTAKg' },
    { id: 'lat-mat-7', title: 'Lật Mặt 7: Một Điều Ước', year: '2024', genre: 'Tâm lý', vote_average: 8.5, category: 'top_rated', overview: 'Câu chuyện gia đình đầy xúc động về tình mẫu tử và sự gắn kết giữa các thế hệ.', poster_path: 'https://lh3.googleusercontent.com/aida/ALJJyrCxz2Vo_o6peKJEmwcRXiqocPFo3T_PuC3f0PYTRz9MHbT_9OR-vPzSx_iTt-HbkBM9A79BJ8SODL2Bhrexk1LU7ejYwO4UUeZ3kHCibKyT-tfYSnGuqCdd-ZlnBLb0H0xyhvOabBUfQfFdPNnLM12tLOjJGQfIFBIPDnHTTIWK2NHZGslu5MFR_MYg-VnBJo9LnwxDlfJkjW4Rs2pfDFVSfA8Snb74tw-6YH-wAPS2mDxoCeI2Di1Gd4C3' }
  ];

  // ---------- Tiện ích ----------
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // Đọc localStorage và kiểm tra đúng kiểu (mảng / object) so với giá trị mặc định
  function readLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      if (Array.isArray(fallback)) return Array.isArray(val) ? val : fallback;
      if (fallback && typeof fallback === 'object') {
        return val && typeof val === 'object' && !Array.isArray(val) ? val : fallback;
      }
      return val == null ? fallback : val;
    } catch (e) { return fallback; }
  }
  function writeLS(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getUsername() {
    const u = readLS('currentUser', {});
    return typeof u.username === 'string' && u.username ? u.username : 'guest';
  }

  // Phim lấy từ TMDB có id số, không nằm trong MOVIES → lưu cache để info/watch tìm lại được
  function cacheMovies(list) {
    const cache = readLS('tmdb-cache', {});
    list.forEach((m) => { cache[m.id] = m; });
    writeLS('tmdb-cache', cache);
  }
  function findMovie(id) {
    if (!id) return null;
    return MOVIES.find((m) => m.id === id) || readLS('tmdb-cache', {})[id] || null;
  }

  // Poster/ảnh lỗi → thay bằng ảnh dự phòng (bắt lỗi toàn trang)
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el && el.tagName === 'IMG' && el.dataset.fb !== '1') {
      el.dataset.fb = '1';
      el.src = FALLBACK_POSTER;
    }
  }, true);

  // ---------- Header chung: theme, đăng nhập, tìm kiếm, badge watchlist ----------
  function updateBadge() {
    const b = document.getElementById('nav-watchlist-badge');
    if (b) b.textContent = String(readLS('watchlist-' + getUsername(), []).length);
  }

  function initChrome() {
    const username = getUsername();

    function applyTheme(mode) {
      const isLight = mode === 'light';
      document.body.classList.toggle('light-mode', isLight);
      document.documentElement.setAttribute('data-bs-theme', isLight ? 'light' : 'dark');
      const icon = document.getElementById('theme-icon');
      const label = document.getElementById('theme-label');
      if (icon) icon.textContent = isLight ? 'dark_mode' : 'light_mode';
      if (label) label.textContent = isLight ? 'Tối' : 'Sáng';
    }
    let theme = 'dark';
    try { theme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
    applyTheme(theme);
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        theme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        try { localStorage.setItem('theme', theme); } catch (e) {}
        applyTheme(theme);
      });
    }

    const authArea = document.getElementById('header-auth-area');
    if (authArea && username !== 'guest') {
      authArea.innerHTML = `
        <a href="./watchlist.html" class="btn btn-sm d-inline-flex align-items-center gap-1" style="color: var(--text); border: 1px solid var(--border);">
          <span class="material-symbols-outlined" style="font-size: 16px;">account_circle</span>
          <span>${escapeHtml(username)}</span>
        </a>
        <button id="logout-btn" type="button" class="btn btn-outline-danger btn-sm">Đăng xuất</button>`;
      document.getElementById('logout-btn').addEventListener('click', () => {
        try { localStorage.removeItem('currentUser'); } catch (e) {}
        window.location.reload();
      });
    }

    const searchForm = document.getElementById('header-search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = (document.getElementById('header-search-input').value || '').trim();
        window.location.href = './search.html?q=' + encodeURIComponent(q);
      });
    }

    updateBadge();
    return username;
  }

  w.AC = { MOVIES, DEMO_VIDEO, FALLBACK_POSTER, escapeHtml, readLS, writeLS, getUsername, cacheMovies, findMovie, initChrome, updateBadge };
})(window);