import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  const [mainMovie, setMainMovie] = useState(null);

  useEffect(() => {
    if (!movies || movies.length === 0) return;

    // Pick a random movie from the list to show in the hero section
    const randomIndex = Math.floor(Math.random() * movies.length);
    setMainMovie(movies[randomIndex]);
  }, [movies]);

  if (!mainMovie) return null;

  const { original_title, overview, id } = mainMovie;

  return (
    <div className="relative w-full h-[70vh] md:h-screen overflow-hidden">
      {/* Dynamic Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />
      
      <VideoTitle
        title={original_title}
        overview={overview}
        movieId={id}
      />
      
      <div className="absolute inset-0 -z-10">
        <VideoBackground movieId={id} />
      </div>
    </div>
  );
};

export default MainContainer;
