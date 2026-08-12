const movies = [
  { title: "Inception", year: 2010, rating: 8.8, genre: "sci-fi" },
  { title: "Interstellar", year: 2014, rating: 8.7, genre: "sci-fi" },
  { title: "The Martian", year: 2015, rating: 8.0, genre: "sci-fi" },
  { title: "Arrival", year: 2016, rating: 7.9, genre: "sci-fi" },
  { title: "Gravity", year: 2013, rating: 7.7, genre: "sci-fi" },
  { title: "Parasite", year: 2019, rating: 8.5, genre: "thriller" },
  { title: "Gone Girl", year: 2014, rating: 8.1, genre: "thriller" },
  { title: "Prisoners", year: 2013, rating: 8.1, genre: "thriller" },
  { title: "Knives Out", year: 2019, rating: 7.9, genre: "thriller" },
  { title: "The Silence of the Lambs", year: 1991, rating: 8.6, genre: "thriller" },
  { title: "The Godfather", year: 1972, rating: 9.2, genre: "crime" },
  { title: "Goodfellas", year: 1990, rating: 8.7, genre: "crime" },
  { title: "The Departed", year: 2006, rating: 8.5, genre: "crime" },
  { title: "Heat", year: 1995, rating: 8.3, genre: "crime" },
  { title: "Pulp Fiction", year: 1994, rating: 8.9, genre: "crime" },
  { title: "The Shawshank Redemption", year: 1994, rating: 9.3, genre: "drama" },
  { title: "Forrest Gump", year: 1994, rating: 8.8, genre: "drama" },
  { title: "The Green Mile", year: 1999, rating: 8.6, genre: "drama" },
  { title: "A Beautiful Mind", year: 2001, rating: 8.2, genre: "drama" },
  { title: "Schindler's List", year: 1993, rating: 9.0, genre: "drama" },
];

const list = document.getElementById("movie-list");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");
const sortBtn = document.getElementById("sort-btn");

let sorted = false;

function render(items) {
  list.innerHTML = items
    .map(m => `
      <li>
        <h3>${m.title}</h3>
        <p>${m.year} · ${m.genre} · ⭐ ${m.rating}</p>
      </li>
    `)
    .join("");
}

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  const genre = genreFilter.value;

  let result = movies.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(query);
    const matchesGenre = genre === "all" || m.genre === genre;
    return matchesSearch && matchesGenre;
  });

  if (sorted) {
    result = [...result].sort((a, b) => b.rating - a.rating);
  }

  render(result);
}

sortBtn.addEventListener("click", () => {
  sorted = !sorted;
  sortBtn.textContent = sorted ? "Default Order" : "Top Rated";
  applyFilters();
});

searchInput.addEventListener("input", applyFilters);
genreFilter.addEventListener("change", applyFilters);

render(movies);