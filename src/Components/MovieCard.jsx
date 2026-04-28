/* import React from "react";
import { IMG_CDN } from "../assets/asserts";

const MovieCard = ({ posterPath }) => {
  if(!posterPath) return null;
  return (
    <div className="w-36 md:w-44 ">
      <img 
        alt="Movie Card" 
        src={IMG_CDN + posterPath}
      />
    </div>
  );
};

export default MovieCard;
 */


// // second comment 
// import { IMG_CDN } from "../assets/asserts";

// const MovieCard = ({ posterPath }) => {
//   if (!posterPath) return null;

//   return (
//     <div className="group relative w-36 md:w-44 cursor-pointer transition-transform duration-300">
      
//       {/* Card Container */}
//       <div className="relative overflow-hidden rounded-2xl shadow-lg 
//                       transition-all duration-500 
//                       group-hover:scale-110 
//                       group-hover:shadow-2xl 
//                       group-hover:shadow-red-900/40">

//         {/* Poster Image */}
//         <img
//           alt="Movie Card"
//           src={IMG_CDN + posterPath}
//           className="w-full h-full object-cover 
//                      transition-transform duration-700 
//                      group-hover:scale-125"
//         />

//         {/* Gradient Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t 
//                         from-black/80 via-black/20 to-transparent 
//                         opacity-0 group-hover:opacity-100 
//                         transition-opacity duration-500" />

//         {/* Bottom Glow */}
//         <div className="absolute inset-0 
//                         bg-red-500/10 opacity-0 
//                         group-hover:opacity-100 
//                         transition-opacity duration-500 blur-xl" />
//       </div>
//     </div>
//   );
// };

// export default MovieCard;

// import { IMG_CDN } from "../assets/asserts";

// const MovieCard = ({ movie }) => {
//   if (!movie?.poster_path) return null;

//   return (
//     // 1. "group" allows children to react when this div is hovered
//     // 2. We use 'relative' so the popup stays attached to this card
//     <div className="group relative w-36 md:w-44 cursor-pointer">
      
//       {/* MAIN POSTER IMAGE */}
//       <div className="transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-2 z-10 relative">
//         <img
//           alt={movie.title}
//           src={IMG_CDN + movie.poster_path}
//           className="rounded-sm shadow-md w-full h-full object-cover"
//         />
//       </div>

//       {/* HOVER INFO CARD (THE POPUP) */}
//       {/* We use scale-0 and group-hover:scale-100 for the pop effect */}
//       <div className="absolute top-0 left-0 w-full z-20 invisible opacity-0 
//                       group-hover:visible group-hover:opacity-100 group-hover:scale-125 
//                       transition-all duration-300 ease-in-out origin-top">
        
//         {/* Background & Shadow for the popup */}
//         <div className="bg-[#181818] rounded-md shadow-2xl overflow-hidden">
//           <img
//             alt="backdrop"
//             src={IMG_CDN + (movie.backdrop_path || movie.poster_path)}
//             className="w-full h-24 object-cover"
//           />
          
//           <div className="p-3 bg-[#181818]">
//             <h2 className="text-white font-bold text-xs mb-1 truncate">{movie.title}</h2>
            
//             <div className="flex items-center gap-2 text-[10px] mb-2">
//                <span className="text-green-500 font-semibold">{movie.vote_average * 10}% Match</span>
//                <span className="text-gray-400 border border-gray-600 px-1">{movie.adult ? "18+" : "13+"}</span>
//             </div>

//             <p className="text-gray-300 text-[8px] line-clamp-3 leading-tight">
//               {movie.overview}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MovieCard;


// In MovieList.js

import { IMG_CDN, API_OPTIONS } from "../assets/asserts"; // Assuming your API options are here

import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";


const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);
  const hoverTimeout = useRef(null); // Ref to store the timer

  const getMovieTrailer = async () => {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos`,
        API_OPTIONS
      );
      const json = await data.json();
      const trailer = json.results?.find((v) => v.type === "Trailer");
      setTrailerKey(trailer?.key || json.results?.[0]?.key);
    } catch (e) { console.error(e); }
  };

  const handleMouseEnter = () => {
    // Only expand if the user hovers for 400ms (Intent-based hover)
    hoverTimeout.current = setTimeout(() => {
      setIsHovered(true);
      if (!trailerKey) getMovieTrailer();
    }, 400);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout.current);
    setIsHovered(false);
  };

  if (!movie?.poster_path) return null;

  return (
    <Link to={"/movie/" + movie.id}>
    <div 
      className="relative w-36 md:w-48 flex-shrink-0 transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* BASE POSTER */}
      <img
        alt="Movie Card"
        src={IMG_CDN + movie.poster_path}
        className={`rounded-md w-full h-full object-cover transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* THE PRO HOVER OVERLAY */}
      {isHovered && (
        <div className="absolute top-[-20%] left-[-20%] w-[180%] z-[100] 
                        bg-[#141414] rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.9)] 
                        animate-in zoom-in-90 duration-200">
          
          {/* Video Container */}
          <div className="relative h-44 w-full bg-black rounded-t-lg overflow-hidden">
            {trailerKey ? (
              <iframe
                className="w-full h-full scale-[1.4]" 
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&modestbranding=1`}
                allow="autoplay"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-900 text-xs">
                Loading Preview...
              </div>
            )}
          </div>

          {/* Info Section */}
          
          <div className="p-4 bg-[#141414] rounded-b-lg border-t border-gray-800">
            <div className="flex justify-between items-center">
              <h3 className="text-white font-bold text-sm">{movie.title}</h3>
              
            </div>
             <div className="flex gap-2 mb-3">
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200">▶</button>
                <button className="w-8 h-8 bg-gray-700/50 border-2 border-gray-500 rounded-full flex items-center justify-center text-white">＋</button>
                <button className="w-8 h-8 bg-gray-700/50 border-2 border-gray-500 rounded-full flex items-center justify-center text-white ml-auto">👍</button>
             </div>
             <div className="flex gap-2 text-[10px] text-gray-400">
              <span className="border border-gray-500 px-1.5 uppercase">{movie.original_language}</span>
              <span>{movie.release_date?.split("-")[0]}</span>
              <span className="text-white font-medium">HD</span>
            </div>
             
             <div className="flex items-center gap-2 mb-2">
                <span className="text-green-500 font-bold text-sm">{Math.floor(movie.vote_average * 10)}% Match</span>
                <span className="text-gray-400 text-xs border border-gray-600 px-1">HD</span>
             </div>
            <div className="text-gray-300 text-[10px] leading-relaxed line-clamp-3">
              {movie.overview}
            </div>
             
          </div>
        </div>
      )}
    </div>
    </Link>
  );
};

export default MovieCard;