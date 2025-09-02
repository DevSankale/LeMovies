import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/tmdbService.js';
import Loader from './components/Loader.jsx';


export default function MoviePage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (err) {
        console.error('Error fetching movie details:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (!movie) return <div>Not found</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex gap-6">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-64 rounded"
        />
        <div>
          <h1 className="text-2xl font-bold">{movie.title}</h1>
          <p className="text-gray-600 my-3">{movie.overview}</p>
          <p className="text-sm text-gray-500">Rating: {movie.vote_average}</p>
          <h3 className="mt-4 font-semibold">Cast</h3>
          <ul className="list-disc pl-5">
            {(movie.credits?.cast || []).slice(0, 6).map((c) => (
              <li key={c.cast_id}>
                {c.name} as {c.character}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
