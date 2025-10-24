import React, { useEffect, useState } from "react";
import { fetchPopular, fetchGenres, searchMovies, discoverMovies } from "../api/tmdb";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import MovieGrid from "../components/MovieGrid";
import Loading from "../components/Loading";

export default function Home(){
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({ genre: "", year: "", sort: "" });
  const [query, setQuery] = useState("");

  const loadPopular = async (p=1) => {
    setLoading(true); setError("");
    try{
      const data = await fetchPopular(p);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    }catch(err){ setError("Failed loading popular movies"); }
    setLoading(false);
  }

  useEffect(() => {
    (async ()=> {
      setLoading(true);
      try{
        const g = await fetchGenres();
        setGenres(g.genres || []);
      }catch(e){}
      setLoading(false);
      loadPopular();
    })()
  }, []);

  const onSearch = async (term) => {
    setQuery(term);
    setPage(1);
    if(!term) { loadPopular(1); return; }
    setLoading(true); setError("");
    try{
      const data = await searchMovies(term, 1);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    }catch(e){ setError("Search failed"); }
    setLoading(false);
  }

  const applyFilters = async (p=1) => {
    setLoading(true); setError("");
    try{
      const payload = {
        page: p,
        with_genres: filters.genre || undefined,
        year: filters.year || undefined,
        sort_by: filters.sort || undefined
      };
      const data = await discoverMovies(payload);
      setMovies(data.results);
      setTotalPages(data.total_pages);
    }catch(e){ setError("Filter failed"); }
    setLoading(false);
  }

  useEffect(() => {
    if (query) return;
    applyFilters(1);
    setPage(1);
  }, [filters]);

  const clearFilters = () => {
    setFilters({ genre: "", year: "", sort: "" });
    setQuery("");
    loadPopular(1);
  }

  const goNext = () => {
    const next = Math.min(totalPages, page + 1);
    setPage(next);
    if (query) searchMovies(query, next).then(d=>{ setMovies(d.results); setTotalPages(d.total_pages); });
    else if (filters.genre || filters.year || filters.sort) discoverMovies({ page: next, with_genres: filters.genre || undefined, year: filters.year || undefined, sort_by: filters.sort || undefined })
      .then(d=>{ setMovies(d.results); setTotalPages(d.total_pages); });
    else loadPopular(next);
  }

  const goPrev = () => {
    const prev = Math.max(1, page-1);
    setPage(prev);
    if (query) searchMovies(query, prev).then(d=>{ setMovies(d.results); setTotalPages(d.total_pages); });
    else if (filters.genre || filters.year || filters.sort) discoverMovies({ page: prev, with_genres: filters.genre || undefined, year: filters.year || undefined, sort_by: filters.sort || undefined })
      .then(d=>{ setMovies(d.results); setTotalPages(d.total_pages); });
    else loadPopular(prev);
  }

  return (
    <div className="container">
      <SearchBar onSearch={onSearch}/>
      <Filters genres={genres} filters={filters} setFilters={setFilters} onClear={clearFilters}/>
      {loading ? <Loading/> : error ? <div className="text-danger text-center py-3">{error}</div> : <MovieGrid movies={movies}/>}
      <div className="d-flex justify-content-center gap-2 my-4">
        <button className="btn btn-outline-primary" onClick={goPrev} disabled={page<=1}>Prev</button>
        <span className="align-self-center">Page {page}</span>
        <button className="btn btn-outline-primary" onClick={goNext} disabled={page>=totalPages}>Next</button>
      </div>
    </div>
  );
}
