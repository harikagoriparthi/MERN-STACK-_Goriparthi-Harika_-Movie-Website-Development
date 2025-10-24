import React from "react";
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  if (!movies || movies.length === 0) return <div className="text-center p-4">No movies found.</div>;
  return (
    <div className="row g-3">
      {movies.map(m => (
        <div key={m.id} className="col-6 col-sm-4 col-md-3">
          <MovieCard movie={m} />
        </div>
      ))}
    </div>
  );
}
