import { useEffect, useState } from "react";
import { API_OPTIONS, TMDB_API_KEY } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  // const trailerVideo = useSelector(store => store.movies.trailerVideo);

  const getMovieVideos = async () => {
    const url = `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${TMDB_API_KEY}&language=en-US`;
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;

    try {
      let response;
      try {
        response = await fetch(url, API_OPTIONS);
      } catch (e) {
        console.warn("Direct fetch for trailer failed, trying proxy...");
      }

      if (!response || !response.ok) {
        response = await fetch(proxyUrl);
      }

      if (!response.ok) {
        throw new Error("Failed to fetch trailer: " + response.status);
      }

      const json = await response.json();
      const filteredData = json.results?.filter((video) => video.type === "Trailer");
      const trailer = filteredData?.length ? filteredData[0] : json.results?.[0];

      if (trailer) {
        dispatch(addTrailerVideo(trailer));
      }
    } catch (error) {
      console.error("Error fetching trailer:", error.message);
    }
  };

  useEffect(() => {
    if (movieId) {
      getMovieVideos();
    }
  }, [movieId]);
};

export default useMovieTrailer;
