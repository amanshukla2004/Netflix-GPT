import MovieList from "./MovieList";
import { useSelector } from "react-redux";
import Shimmer from "./Shimmer";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  const { nowPlayingMovies, error } = movies;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-black text-white h-64">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Oops! Something went wrong.</h2>
        <p className="text-gray-400 text-center max-w-md">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-6 px-6 py-2 bg-red-600 rounded-md hover:bg-red-700 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!nowPlayingMovies) return <Shimmer />;

  return (
    <div className="relative z-20 bg-black -mt-16 md:-mt-32 px-2 md:px-2 pb-10">
      <MovieList title="Now Playing" movies={movies.nowPlayingMovies} />
      
      <MovieList title="Popular" movies={movies.popularMovies} />
      <MovieList title="Upcoming Movies" movies={movies.upcomingMovies} />
      <MovieList title="Trending" movies={movies.nowPlayingMovies} />
      {/* <MovieList title="Horror Movies" movies={movies.nowPlayingMovies} /> */}
    </div>
  );
};

export default SecondaryContainer;
