import { useEffect } from "react";

import { API_OPTIONS } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addPopularVideo } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  const popularMovies = useSelector(store => store.movies.popularMovies);

  const getPopularMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      API_OPTIONS,
    );

    const json = await data.json();
    // console.log(json);
    // json.results -> array of 20 movies
    // console.log(json.results);

    dispatch(addPopularVideo(json.results));
  };

  useEffect(() => {
    !popularMovies && getPopularMovies();
  }, []);
};

export default usePopularMovies;
