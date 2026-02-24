import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  //console.log("MovieList", movies);
  return (
    <div className="">
      <h1 className=" text-white text-3xl mb-4">{title}</h1>
      <div className="flex overflow-y-hidden scroll-smooth no-scrollbar">
        <div className="flex gap-2">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} posterPath={movie.poster_path} />
          ))}
        </div>
        hi
      </div>
    </div>
  );
};

export default MovieList;
