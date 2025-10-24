import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../api/tmdb";
import { useParams, Link } from "react-router-dom";
import { imgUrl } from "../utils/helpers";
import Loading from "../components/Loading";

export default function MovieDetails(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async ()=> {
      try{
        const data = await fetchMovieDetails(id);
        setMovie(data);
      }catch(e){}
      setLoading(false);
    })()
  }, [id]);

  if(loading) return <Loading/>
  if(!movie) return <div className="text-center py-4">Movie not found</div>

  const trailer = movie.videos?.results?.find(v=>v.type==="Trailer")?.key;

  return (
    <div className="container py-3">
      <Link to="/" className="btn btn-outline-secondary mb-3">← Back</Link>
      <div className="row g-3">
        <div className="col-md-4">
          <img src={imgUrl(movie.poster_path)} className="img-fluid rounded" alt={movie.title}/>
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <p><strong>Release:</strong> {movie.release_date} • <strong>Rating:</strong> ⭐ {movie.vote_average}</p>
          <p><strong>Genres:</strong> {movie.genres.map(g=>g.name).join(", ")}</p>
          <p>{movie.overview}</p>
          {trailer && 
            <div className="ratio ratio-16x9">
              <iframe src={`https://www.youtube.com/embed/${trailer}`} title="Trailer" allowFullScreen></iframe>
            </div>
          }
        </div>
      </div>
    </div>
  );
}
