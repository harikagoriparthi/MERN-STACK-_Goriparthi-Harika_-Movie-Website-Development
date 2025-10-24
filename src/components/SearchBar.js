import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSearch(term.trim());
  }

  return (
    <form onSubmit={submit} className="mb-3 d-flex gap-2">
      <input
        type="text"
        value={term}
        onChange={e => setTerm(e.target.value)}
        placeholder="Search movies by title..."
        className="form-control"
      />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  )
}
