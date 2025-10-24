import React from "react";

export default function Filters({ genres, filters, setFilters, onClear }) {
  const handleGenre = e => setFilters(prev => ({ ...prev, genre: e.target.value }));
  const handleYear = e => setFilters(prev => ({ ...prev, year: e.target.value }));
  const handleSort = e => setFilters(prev => ({ ...prev, sort: e.target.value }));

  return (
    <div className="mb-3 d-flex flex-wrap gap-2">
      <select className="form-select w-auto" value={filters.genre} onChange={handleGenre}>
        <option value="">All Genres</option>
        {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>

      <input type="number" className="form-control w-auto" placeholder="Year" value={filters.year} onChange={handleYear} />

      <select className="form-select w-auto" value={filters.sort} onChange={handleSort}>
        <option value="">Sort: Default</option>
        <option value="popularity.desc">Popularity ⬇</option>
        <option value="popularity.asc">Popularity ⬆</option>
        <option value="release_date.desc">Release Date ⬇</option>
        <option value="release_date.asc">Release Date ⬆</option>
        <option value="vote_average.desc">Rating ⬇</option>
        <option value="vote_average.asc">Rating ⬆</option>
      </select>

      <button className="btn btn-outline-secondary" onClick={onClear}>Clear</button>
    </div>
  );
}
