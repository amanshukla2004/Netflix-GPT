import { useEffect } from "react";

import { API_OPTIONS, TMDB_API_KEY } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addPopularVideo, setError } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  const popularMovies = useSelector(store => store.movies.popularMovies);

  const getPopularMovies = async () => {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`;
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;

    try {
      let response;
      try {
        response = await fetch(url, API_OPTIONS);
      } catch (e) {
        console.warn("Direct fetch blocked, trying proxy...");
      }

      if (!response || !response.ok) {
        response = await fetch(proxyUrl);
      }

      if (!response.ok) {
        throw new Error("Failed to fetch popular movies: " + response.status);
      }

      const json = await response.json();
      dispatch(addPopularVideo(json.results));
    } catch (error) {
      console.error("Error fetching popular movies:", error.message);
      dispatch(setError("Failed to load popular movies."));
    }
  };

  useEffect(() => {
    !popularMovies && getPopularMovies();
  }, []);
};

export default usePopularMovies;
