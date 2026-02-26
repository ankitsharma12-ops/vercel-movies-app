async function loadMovies() {
  const grid = document.getElementById('movies-grid');
  const loading = document.getElementById('loading');

  loading.style.display = 'block';
  grid.innerHTML = '';

  try {
    const response = await fetch('/api/movies');
    const movies = await response.json();

    loading.style.display = 'none';

    if (!Array.isArray(movies)) {
      grid.innerHTML = '<p class="error">❌ Error fetching movies. Check API.</p>';
      return;
    }

    movies.forEach(movie => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.innerHTML = `
        <h3>${movie.title}</h3>
        <p>📅 Year: ${movie.year || 'N/A'}</p>
        <p>🎭 Genre: ${movie.genres ? movie.genres.slice(0, 2).join(', ') : 'N/A'}</p>
        <p class="rating">⭐ IMDB: ${movie.imdb?.rating || 'N/A'}</p>
      `;
      grid.appendChild(card);
    });

  } catch (error) {
    loading.style.display = 'none';
    grid.innerHTML = `<p class="error">❌ ${error.message}</p>`;
  }
}