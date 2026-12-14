
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

async function request(params) {
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    throw new Error("Please configure your OMDb API key in the .env file.");
  }

  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to connect to the movie server.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "No movies found.");
  }

  return data;
}

export async function searchMovies(query, page = 1) {
  return request({
    s: query,
    type: "movie",
    page: String(page),
  });
}

export async function getMovieDetails(imdbID) {
  return request({
    i: imdbID,
    plot: "full",
  });
}
