import { useEffect } from "react";

import { API_OPTIONS } from "../assets/asserts";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/moviesSlice";

const useNowPlayingMovies = () => {
  const dispatch = useDispatch();

  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies,
  );

  const getNowPlayingMovies = async () => {
    try {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/now_playing?page=1",
        API_OPTIONS,
      );

      if (!data.ok) {
        throw new Error("Failed to fetch movies: " + data.status);
      }

      const json = await data.json();
      dispatch(addNowPlayingMovies(json.results));
    } catch (error) {
      console.error("Error fetching now playing movies:", error);
    }
  };

  useEffect(() => {
    !nowPlayingMovies &&  getNowPlayingMovies();
  }, []);
};

export default useNowPlayingMovies;
