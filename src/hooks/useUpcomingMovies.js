import { useEffect } from "react";

import { API_OPTIONS } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingVideo } from "../utils/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();

  const upcomingMovies = useSelector(store => store.movies.upcomingMovies);

  const getUpcomingMovies = async () => {
    try {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/upcoming",
        API_OPTIONS,
      );

      if (!data.ok) {
        throw new Error("Failed to fetch upcoming movies: " + data.status);
      }

      const json = await data.json();
      dispatch(addUpcomingVideo(json.results));
    } catch (error) {
      console.error("Error fetching upcoming movies:", error);
    }
  };

  useEffect(() => {
    !upcomingMovies && getUpcomingMovies();
  }, []);
};

export default useUpcomingMovies;
