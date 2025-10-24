import React from "react";
import { Link } from "react-router-dom";
import { imgUrl, getYear } from "../utils/helpers";

export default function MovieCard({ movie }) {
  return (
    <div className="card h-100">
      <Link to={`/movie/${movie.id}`}>
        <img src={imgUrl(movie.poster_path)} className="card-img-top" alt={movie.title} />
      </Link>
      <div className="card-body">
        <Link to={`/movie/${movie.id}`} className="card-title h6 text-decoration-none">{movie.title}</Link>
        <p className="card-text text-muted mb-0">{getYear(movie.release_date)} • ⭐ {movie.vote_average}</p>
      </div>
    </div>
  );
}
