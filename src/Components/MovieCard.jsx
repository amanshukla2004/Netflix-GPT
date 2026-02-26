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



import { IMG_CDN } from "../assets/asserts";

const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null;

  return (
    <div className="group relative w-36 md:w-44 cursor-pointer transition-transform duration-300">
      
      {/* Card Container */}
      <div className="relative overflow-hidden rounded-2xl shadow-lg 
                      transition-all duration-500 
                      group-hover:scale-110 
                      group-hover:shadow-2xl 
                      group-hover:shadow-red-900/40">

        {/* Poster Image */}
        <img
          alt="Movie Card"
          src={IMG_CDN + posterPath}
          className="w-full h-full object-cover 
                     transition-transform duration-700 
                     group-hover:scale-125"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t 
                        from-black/80 via-black/20 to-transparent 
                        opacity-0 group-hover:opacity-100 
                        transition-opacity duration-500" />

        {/* Bottom Glow */}
        <div className="absolute inset-0 
                        bg-red-500/10 opacity-0 
                        group-hover:opacity-100 
                        transition-opacity duration-500 blur-xl" />
      </div>
    </div>
  );
};

export default MovieCard;