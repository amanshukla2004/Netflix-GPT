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
    
    // CORS Proxy fallback for mobile networks
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;

    try {
      console.log("Attempting to fetch movies...");
      let response = await fetch(url, API_OPTIONS);

      // If direct fetch fails (common on mobile CORS), try via proxy
      if (!response.ok) {
        console.warn("Direct fetch failed, trying via CORS proxy...");
        response = await fetch(proxyUrl);
      }

      if (!response.ok) {
        throw new Error("Failed to fetch movies after proxy attempt: " + response.status);
      }

      const json = await response.json();
      dispatch(addNowPlayingMovies(json.results));
    } catch (error) {
      console.error("CORS/Network Error:", error.message);
      dispatch(setError("Network error. Your mobile network might be blocking TMDB. Try Wi-Fi or a VPN."));
    }
  };

  useEffect(() => {
    !nowPlayingMovies && getNowPlayingMovies();
  }, []);
};

export default useNowPlayingMovies;
