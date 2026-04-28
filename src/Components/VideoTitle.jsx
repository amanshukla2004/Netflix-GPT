import React from "react";
import { Link } from "react-router-dom";

const VideoTitle = ({ title, overview, movieId }) => {
  // return (
  //   <div className="pt-[15%] px-24 absolute text-white bg-gradient-to-r from-black/100 w-full -full aspect-video ">
  //     <h1 className="text-6xl font-bold ">{title}</h1>
  //     <p className="py-8 text-lg w-1/3 "> {overview}</p>
  //     <div className="flex gap-5">
  //       <button
  //         className="flex items-center justify-center gap-2
  //                  bg-white/40 text-black
  //                  px-7 py-3
  //                  text-xl font-semibold

  //                  rounded-lg
  //                  shadow-md
  //                  transition-all duration-500
  //                  hover:scale-[1.08]
  //                  hover:opacity-60
  //                  "
  //       >
  //         ▶ Play
  //       </button>
  //       <button
  //         className="flex items-center justify-center gap-2
  //                  bg-gray-600/40 text-white
  //                  px-7 py-3
  //                  text-xl font-semibold

  //                  rounded-lg
  //                  shadow-md
  //                  transition-all duration-500
  //                  hover:scale-[1.08]
  //                  "
  //       >
  //         More Info
  //       </button>
  //     </div>
  //   </div>
  // );
  
    return (
      
      <div
        className="absolute inset-0 z-20 flex flex-col justify-center 
                bg-gradient-to-r from-black via-black/80 to-transparent 
                px-6 md:px-16 lg:px-24 text-white"
      >
        <h1 className="text-3xl sm:text-2xl md:text-6xl font-bold max-w-2xl">
          {title}
        </h1>

        <p
          className="mt-4 text-sm sm:text-base md:text-lg 
                    max-w-2xs md:max-w-2xl line-clamp-3 md:line-clamp-none"
        >
          {overview}
        </p>

        <div className= "flex gap-4 mt-6">
          <button
            className="bg-white text-black 
                           px-7 md:px-10 py-2 md:py-3 
                           text-sm md:text-lg font-semibold
                           rounded-3xl
                           transition-all duration-300
                           hover:scale-105 hover:bg-opacity-80"
          >
             Play
          </button>

          <Link to={"/movie/" + movieId}>
          <button
            className="bg-gray-600/70 text-white
                           px-5 md:px-7 py-2 md:py-3
                           text-sm md:text-lg font-semibold
                           rounded-3xl
                           transition-all duration-300
                           hover:scale-105 hover:bg-gray-500"
          >
            More Info
          </button>
          </Link>
        </div>
      </div>
    );
  };


export default VideoTitle;
