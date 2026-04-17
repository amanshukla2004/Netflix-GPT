import { useEffect } from "react";

import { API_OPTIONS } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addUpcomingVideo } from "../utils/moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();

  const upcomingMovies = useSelector(store => store.movies.upcomingMovies);

  const getUpcomingMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/upcoming",
      API_OPTIONS,
    );

    const json = await data.json();
    // console.log(json);
    // json.results -> array of 20 movies
    // console.log(json.results);

    dispatch(addUpcomingVideo(json.results));
  };

  useEffect(() => {
    !upcomingMovies && getUpcomingMovies();
  }, []);
};

export default useUpcomingMovies;
