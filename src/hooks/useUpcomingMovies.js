import { useEffect } from "react";

import { API_OPTIONS, TMDB_API_KEY } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingVideo, setError } from "../utils/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();

  const upcomingMovies = useSelector(store => store.movies.upcomingMovies);

  const getUpcomingMovies = async () => {
    const url = `https://api.themoviedb.org/3/movie/upcoming?api_key=${TMDB_API_KEY}`;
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
        throw new Error("Failed to fetch upcoming movies: " + response.status);
      }

      const json = await response.json();
      dispatch(addUpcomingVideo(json.results));
    } catch (error) {
      console.error("Error fetching upcoming movies:", error.message);
      dispatch(setError("Failed to load upcoming movies."));
    }
  };

  useEffect(() => {
    !upcomingMovies && getUpcomingMovies();
  }, []);
};

export default useUpcomingMovies;
