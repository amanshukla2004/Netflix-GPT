import { useEffect } from "react";

import { API_OPTIONS } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addPopularVideo } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  const popularMovies = useSelector(store => store.movies.popularMovies);

  const getPopularMovies = async () => {
    try {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        API_OPTIONS,
      );

      if (!data.ok) {
        throw new Error("Failed to fetch popular movies: " + data.status);
      }

      const json = await data.json();
      dispatch(addPopularVideo(json.results));
    } catch (error) {
      console.error("Error fetching popular movies:", error);
    }
  };

  useEffect(() => {
    !popularMovies && getPopularMovies();
  }, []);
};

export default usePopularMovies;
