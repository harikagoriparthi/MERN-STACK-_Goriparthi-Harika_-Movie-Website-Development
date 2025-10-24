import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand text-primary" to="/">MovieApp</Link>
        <span className="navbar-text">
          Powered by <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">TMDb</a>
        </span>
      </div>
    </nav>
  );
}
