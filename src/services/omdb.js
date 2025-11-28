// src/services/omdb.js
const API_KEY = "f4369b13"; // your key
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query, page = 1, type = "") {
  if (!query) return { Search: [], totalResults: 0, Response: "False" };

  const typeParam = type ? `&type=${type}` : "";
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(
      query
    )}&page=${page}${typeParam}`
  );
  const data = await res.json();
  return data;
}

export async function getMovieDetails(id) {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  const data = await res.json();
  return data;
}
