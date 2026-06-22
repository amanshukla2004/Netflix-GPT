import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TMDB_API_KEY, IMG_CDN } from "../assets/asserts";
import Header from "./Header";
import MovieList from "./MovieList";

const MovieDetail = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [director, setDirector] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchMovieDetails();
    fetchMovieTrailer();
    fetchCredits();
    fetchSimilarMovies();
  }, [movieId]);

  const fetchMovieDetails = async () => {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&api_key=${TMDB_API_KEY}`
      );
      const json = await data.json();
      setMovie(json);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMovieTrailer = async () => {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US&api_key=${TMDB_API_KEY}`
      );
      const json = await data.json();
      const trailerVideo = json.results?.find((v) => v.type === "Trailer") || json.results?.[0];
      setTrailer(trailerVideo);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCredits = async () => {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US&api_key=${TMDB_API_KEY}`
      );
      const json = await data.json();
      setCast(json.cast?.slice(0, 10)); // Get top 10 actors
      const dir = json.crew?.find(person => person.job === "Director");
      setDirector(dir ? dir.name : "Unknown");
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSimilarMovies = async () => {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/similar?language=en-US&page=1&api_key=${TMDB_API_KEY}`
      );
      const json = await data.json();
      setSimilarMovies(json.results);
    } catch (error) {
      console.error(error);
    }
  };

  if (!movie) return null;

  const formatCurrency = (amount) => {
    return amount > 0 ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount) : "N/A";
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Header />
      
      {/* Immersive Hero Section */}
      <div className="relative h-[85vh] md:h-[90vh] w-full">
        <div className="absolute inset-0">
          <img
            src={IMG_CDN + movie.backdrop_path}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/20 to-transparent " />
        </div>

        <div className="relative z-10 p-6 md:p-20 flex flex-col justify-end h-full max-w-5xl">
          <h1 className="text-4xl md:text-7xl font-extrabold mb-2 tracking-tighter">{movie.title}</h1>
          {movie.tagline && (
             <p className="text-xl md:text-2xl italic text-gray-300 mb-6 font-light">"{movie.tagline}"</p>
          )}

          <div className="flex flex-wrap items-center gap-4 text-base md:text-lg mb-6 text-gray-200">
            <span className="text-green-500 font-bold">{Math.floor(movie.vote_average * 10)}% Match</span>
            <span className="text-gray-400 font-medium">{movie.release_date?.split("-")[0]}</span>
            <span className="border border-gray-500 px-2 py-0.5 text-xs text-gray-300 font-bold">{movie.adult ? "18+" : "13+"}</span>
            <span className="text-gray-300">{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
            <span className="bg-red-600 px-2 py-0.5 rounded text-xs font-bold">4K ULTRA HD</span>
          </div>
          
          <p className="text-base md:text-xl mb-8 leading-relaxed max-w-3xl text-gray-200">
            {movie.overview}
          </p>

          <div className="flex gap-4">
             {trailer && (
                <button 
                  className="bg-white text-black px-8 md:px-12 py-3 rounded-md font-bold text-lg md:text-xl flex items-center gap-2 transition-transform hover:scale-105"
                  onClick={() => window.open(`https://www.youtube.com/watch?v=${trailer.key}`)}
                >
                  <span className="text-2xl">▶</span> Play Trailer
                </button>
             )}
             <button 
               onClick={() => navigate(-1)}
               className="bg-gray-500/40 text-white px-8 md:px-10 py-3 rounded-md font-bold text-lg md:text-xl backdrop-blur-md transition-transform hover:scale-105 border border-white/20"
             >
                Go Back
             </button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-6 md:px-16 lg:px-20 -mt-10 relative z-20 space-y-16 pb-20">
        
        {/* Cast Section */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white border-l-4 border-red-600 pl-4">Top Cast</h2>
          <div className="flex overflow-x-auto gap-8 pb-4 no-scrollbar">
            {cast.map((person) => (
              <div key={person.id} className="flex-shrink-0 w-28 md:w-32 group">
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-gray-700 group-hover:border-red-600 transition-colors">
                  <img
                    src={person.profile_path ? IMG_CDN + person.profile_path : "https://via.placeholder.com/150?text=No+Photo"}
                    alt={person.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-bold text-sm md:text-base leading-tight truncate">{person.name}</p>
                  <p className="text-gray-400 text-xs mt-1 truncate">{person.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Movie Info Grid */}
        <div className="bg-[#181818] p-8 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-bold mb-8 opacity-50 uppercase tracking-widest text-center">Movie Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                <div className="space-y-2">
                    <p className="text-gray-500 text-sm font-bold uppercase">Director</p>
                    <p className="text-lg">{director}</p>
                </div>
                <div className="space-y-2">
                    <p className="text-gray-500 text-sm font-bold uppercase">Budget</p>
                    <p className="text-lg">{formatCurrency(movie.budget)}</p>
                </div>
                <div className="space-y-2">
                    <p className="text-gray-500 text-sm font-bold uppercase">Revenue</p>
                    <p className="text-lg text-green-400">{formatCurrency(movie.revenue)}</p>
                </div>
                <div className="space-y-2">
                    <p className="text-gray-500 text-sm font-bold uppercase">Status</p>
                    <p className="text-lg">{movie.status}</p>
                </div>
            </div>
            
            <div className="mt-10 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                   <p className="text-gray-500 text-sm font-bold uppercase mb-4">Production Companies</p>
                   <div className="flex flex-wrap gap-4">
                     {movie.production_companies?.map(company => (
                       <span key={company.id} className="bg-gray-800 px-3 py-1 rounded text-sm text-gray-300">{company.name}</span>
                     ))}
                   </div>
                </div>
                <div>
                    <p className="text-gray-500 text-sm font-bold uppercase mb-4">Genres</p>
                    <div className="flex flex-wrap gap-2">
                        {movie.genres?.map(genre => (
                            <span key={genre.id} className="border border-red-600/50 text-red-500 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">{genre.name}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Similar Movies Section */}
        {similarMovies.length > 0 && (
           <div className="pt-10">
              <MovieList title="More Like This" movies={similarMovies} />
           </div>
        )}

      </div>
    </div>
  );
};

export default MovieDetail;
