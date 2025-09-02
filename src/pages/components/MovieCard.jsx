import { Link } from 'react-router-dom';
export default function MovieCard({ movie }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '/placeholder.png';
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <img src={poster} alt={movie.title} className="w-full h-64 object-cover"/>
      <div className="p-3">
        <h3 className="font-semibold">{movie.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{movie.overview}</p>
        <Link to={`/movie/${movie.id}`} className="text-blue-600">Details</Link>
      </div>
    </div>
  );
}
