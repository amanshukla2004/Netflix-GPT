import { useEffect } from "react";

import { API_OPTIONS, TMDB_API_KEY } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies, setError } from "../utils/moviesSlice";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies,
  );

  const getNowPlayingMovies = async () => {
    const url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${TMDB_API_KEY}&page=1`;
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;

    try {
      console.log("Attempting to fetch movies...");
      // Removed API_OPTIONS to avoid CORS preflight OPTIONS request which often fails on proxies.
      // The api_key is already in the URL, so Authorization header is not needed.
      const response = await fetch(proxyUrl);
      
      if (!response.ok) {
        throw new Error("Failed to fetch movies: " + response.status);
      }

      const json = await response.json();
      dispatch(addNowPlayingMovies(json.results));
    } catch (error) {
      console.error("CORS/Network Error:", error.message);
      dispatch(setError("Network error. TMDB is blocked on this network. Please try Wi-Fi or a VPN."));
    }
  };

  useEffect(() => {
    !nowPlayingMovies && getNowPlayingMovies();
  }, []);
};

export default useNowPlayingMovies;
