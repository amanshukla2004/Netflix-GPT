import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestion = () => {
  const gpt = useSelector((store) => store.gpt);
  const { movieNames, movieResults } = gpt;
  if (!movieNames) return null;

  return (
    <div className="absolute top-2/3 left-0 w-full bg-gray-900 flex items-center text-white">
      <div className="p-8 overflow-x-hidden relative z-20">
        {movieNames.map((movieName, index) => (
          <MovieList
            key={movieName}
            title={movieName}
            movies={movieResults[index]} 
          />
        ))}
      </div>
    </div>
  );
};



export default GptMovieSuggestion;

// lg:-mt-[12%] -mt-[80%]
