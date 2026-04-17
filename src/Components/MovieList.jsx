import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  console.log("MovieList", movies);
  return (
    <div className="">
      <h1 className=" text-white text-3xl mb-1 px-6">{title}</h1>
      <div className="flex overflow-y-hidden scroll-smooth no-scrollbar">
        <div className="flex gap-2.5 md:gap-3 p-6">
          {movies?.map((movie) => (
            // Pass the whole movie object as a prop
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
// --------