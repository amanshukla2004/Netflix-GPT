import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => {
  //m1 -const [ trailerId, setTrailerId ] = useState(null);
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieId);

  return (
    <div className="">
      <iframe
        className="h-screen w-screen aspect-video"
        //width="100%"
        //height="100%"
        //src={"https://www.youtube.com/embed/" + trailerVideo?.key}
        /* src={
          "https://www.youtube.com/embed/" +
          trailerVideo?.key +
          "?autoplay=1&mute=1&controls=0&loop=1&playlist=" +
          trailerVideo?.key
        } */
        src={`https://www.youtube.com/embed/${trailerVideo?.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerVideo?.key}&modestbranding=1&rel=0&showinfo=0`}
        title="YouTube video player"
        //frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        //allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoBackground;

// one way to use the trailer is by using a state variable - trailerId

// other way is to put that trailer to the redux store
