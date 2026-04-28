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
      let response;

      try {
        response = await fetch(url, API_OPTIONS);
      } catch (e) {
        console.warn("Direct fetch threw error (likely blocked), trying proxy...", e);
      }

      // If direct fetch failed or threw, use the proxy
      if (!response || !response.ok) {
        console.log("Using CORS proxy fallback...");
        response = await fetch(proxyUrl);
      }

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
