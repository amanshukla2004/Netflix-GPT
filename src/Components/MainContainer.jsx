// import React from "react";
// import { useSelector } from "react-redux";
// import VideoTitle from "./VideoTitle";
// import VideoBackground from "./VideoBackground";

// const MainContainer = () => {
//   const movies = useSelector((store) => store.movies?.nowPlayingMovies);

//   if (movies === null) {
//     // known as early return
//     return; // can put a shimmer
//   }

//   const randomIndex = Math.floor(Math.random() * movies.length);
//   //const randomMovie = movies[randomIndex];

//   const mainMovie = movies[randomIndex];
//   // console.log(mainMovie);

//   const { original_title, overview, id } = mainMovie;
//   return (
//     <div>
//       <VideoTitle title={original_title} overview={overview} />
//       <VideoBackground movieId={id} />
//     </div>
//   );
// };

// export default MainContainer;

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  const [mainMovie, setMainMovie] = useState(null);

  useEffect(() => {
    if (!movies || movies.length === 0) return;

    const randomIndex = Math.floor(Math.random() * movies.length);

    setMainMovie(movies[randomIndex]);
  }, [movies]);

  if (!mainMovie) return null;

  /*  return (
    <div className="relative h-2/3">
      <VideoTitle
        title={mainMovie.original_title}
        overview={mainMovie.overview}
      />
      <VideoBackground movieId={mainMovie.id} />
    </div>
  ); */
  return (
    <div
      className="relative w-full h-[70vh] md:h-screen overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-t 
before:from-black before:via-transparent before:to-black/30"
    >
      <VideoTitle
        title={mainMovie.original_title}
        overview={mainMovie.overview}
      />
     <div className="absolute inset-0 -z-10">
      <VideoBackground movieId={mainMovie.id} />
    </div>
    </div>
  );
};

export default MainContainer;

// there was problem -> title differnet and trailer different so copied the code from chatgpt
