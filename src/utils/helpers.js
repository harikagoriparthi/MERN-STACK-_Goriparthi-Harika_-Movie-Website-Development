export const imgUrl = (path) => {
  const base = "https://image.tmdb.org/t/p/w500";
  return path ? `${base}${path}` : "/placeholder.png";
}

export const getYear = (dateString) => {
  if (!dateString) return "N/A";
  const d = new Date(dateString);
  return isNaN(d.getFullYear()) ? "N/A" : d.getFullYear();
}
