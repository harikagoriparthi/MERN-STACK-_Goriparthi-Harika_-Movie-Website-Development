import axios from "axios";

// Paste your TMDb API key here
const API_KEY = "97810d2af5989ce93b2f5857eea27581"; 
const BASE = "https://api.themoviedb.org/3";

const client = axios.create({
  baseURL: BASE,
  params: {
    api_key: API_KEY,
    language: "en-US",
  }
});

export const fetchPopular = (page = 1) =>
  client.get("/movie/popular", { params: { page } }).then(res => res.data);

export const searchMovies = (query, page = 1) =>
  client.get("/search/movie", { params: { query, page, include_adult: false } }).then(res => res.data);

export const fetchGenres = () =>
  client.get("/genre/movie/list").then(res => res.data);

export const fetchMovieDetails = (id) =>
  client.get(`/movie/${id}`, { params: { append_to_response: "videos,credits" } }).then(res => res.data);

export const discoverMovies = ({ page=1, with_genres, year, sort_by }) =>
  client.get("/discover/movie", { params: { page, with_genres, primary_release_year: year, sort_by } }).then(res => res.data);
