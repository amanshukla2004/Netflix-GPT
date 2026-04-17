
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

/* const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  return (
    movies.nowPlayingMovies && (
      <div className="  bg-black ">
        <div
          className="overflow-x-hidden px-2 -mt-[20%] relative z-20"
        >
          <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />

          <MovieList title={"Trending"} movies={movies.nowPlayingMovies} />

          <MovieList title={"Popular"} movies={movies.popularMovies} />

          <MovieList
            title={"Upcoming Movies"}
            movies={movies.nowPlayingMovies}
          />

          <MovieList title={"Horror Movies"} movies={movies.nowPlayingMovies} />
        </div>
      </div>
    )
  );
}; */
const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  if (!movies.nowPlayingMovies) return null;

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
