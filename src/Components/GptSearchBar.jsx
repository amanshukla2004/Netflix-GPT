// import openai from "../utils/openai";
// import { useRef } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import lang from "../utils/languageConstants";
// import { API_OPTIONS } from "../assets/asserts";
// import { addGptMovieResult } from "../utils/gptSlice";
// import client from "../utils/openai";

// const GptSearchBar = () => {
//   const dispatch = useDispatch();
//   const langKey = useSelector((store) => store.config.lang);
//   const searchText = useRef(null);

//   // search movie in TMDB
//   const searchMovieTMDB = async (movie) => {
//     const data = await fetch(
//       "https://api.themoviedb.org/3/search/movie?query=" +
//         movie +
//         "&include_adult=false&language=en-US&page=1",
//       API_OPTIONS,
//     );
//     const json = await data.json();

//     return json.results;
//   };

//   const handleGptSearchClick = async () => {
//     console.log(searchText.current.value);
//     // Make an API call to GPT API and get Movie Results
//     //.
//     let gptMovies = [];
//     let tmdbResults = [];
//     try {
//       const gptQuery =
//         "Act as a Movie Recommendation system and suggest some movies for the query : " +
//         searchText.current.value +
//         ". only give me names of 5 movies, comma seperated like the example result given ahead. Example Result: Gadar, Sholay, Don, Golmaal, Koi Mil Gaya";

//       /* const gptResults = await openai.chat.completions.create({
//         messages: [{ role: "user", content: gptQuery }],
//         model: "gpt-3.5-turbo",
//       }); */
//       const response = await client.responses.create({
//         model: "openai/gpt-oss-20b",
//         input: gptQuery,
//       });
//       console.log("response.output_text", response.output_text);

//      /*  if (!gptResults.choices) {
//         // TODO: Write Error Handling
//       }
//  */
//       //console.log(gptResults.choices?.[0]?.message?.content);

//       // Andaz Apna Apna, Hera Pheri, Chupke Chupke, Jaane Bhi Do Yaaro, Padosan
//       //const gptMovies = gptResults.choices?.[0]?.message?.content.split(","); // array
//       gptMovies = response.output_text.split(",").map((movie) => movie.trim());

//       console.log("gptMovies", gptMovies);

//       // ["Andaz Apna Apna", "Hera Pheri", "Chupke Chupke", "Jaane Bhi Do Yaaro", "Padosan"]

//       // For each movie I will search TMDB API

//       const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
//       // [Promise, Promise, Promise, Promise, Promise]

//       tmdbResults = await Promise.all(promiseArray);

//       console.log(tmdbResults);
//     } catch (error) {
//       console.log(
//         "there is problem with the ai API (work on it ) and for now i have put some demo movies in the addGptMovieResult (gptSlice) , =this is just a jugaad !! ",
//       );

//       /* gptMovies = [
//         "Mad Max: Fury Road",
//         "John Wick",
//         "The Dark Knight",
//         "Gladiator",
//         "Mission: Impossible - Fallout",
//       ]; */
//       gptMovies = [
//         "Raaz",
//         "1920",
//         "Ek Thi Daayan",
//         "Bhoot: Part One – The Haunted Ship",
//         "Pari",
//       ];

//       const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
//       // [Promise, Promise, Promise, Promise, Promise]

//       tmdbResults = await Promise.all(promiseArray);

//       console.log(tmdbResults);
//     }
//     //.
//     dispatch(
//       addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults }),
//     );
//   };

//   return (
//     <div className=" bg-gray-800 flex justify-center items-center w-full h-screen">
//       <form
//         className=" lg:w-1/2 bg-black/40 rounded-4xl flex items-center p-4 gap-4 flex-col lg:flex-row "
//         onSubmit={(e) => e.preventDefault()}
//       >
//         {/* <input
//           ref={searchText}
//           type="text"
//           className="flex-3 px-6 py-4 bg-gray-300 rounded-4xl
//           "
//           placeholder={lang[langKey].gptSearchPlaceHolder}

//         ></input> */}
//         {/* Search Input */}
//         <div className="relative w-full">
//           <input
//             ref={searchText}
//             type="text"
//             placeholder={lang[langKey].gptSearchPlaceHolder}
//             className="relative z-10 w-full px-6 py-4 rounded-full
//     bg-white/10 text-white placeholder-gray-300
//     focus:outline-none focus:ring-0"
//           />

//           {/* Animated Gradient Border */}
//           <div
//             className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r
//   from-red-500 via-pink-500 to-purple-500
//   animate-gradient pointer-events-none"
//           >
//             <div className="w-full h-full bg-gray-900 rounded-full"></div>
//           </div>

//           {/* Breathing Glow */}
//           <div
//             className="absolute inset-0 rounded-full
//   bg-gradient-to-r from-red-500/40 via-pink-500/40 to-purple-500/40
//   blur-2xl animate-breathe pointer-events-none"
//           ></div>
//         </div>
//         {/* <button
//           className="flex-1 px-6 py-4 bg-red-700 hover:opacity-70 transition-all duration-200 text-white rounded-4xl"
//           onClick={handleGptSearchClick}
//         >
//           {lang[langKey].search}
//         </button> */}
//         {/* 3D Animated Button */}
//         <button
//           className="relative px-8 py-4 rounded-full text-white font-semibold
//       bg-gradient-to-r from-red-600 to-red-800
//       shadow-lg shadow-red-900/50
//       transform transition-all duration-200
//       hover:scale-105 hover:shadow-2xl hover:shadow-red-600/60
//       active:scale-95 active:translate-y-1"
//           onClick={handleGptSearchClick}
//         >
//           <span className="relative z-10">{lang[langKey].search}</span>

//           {/* Moving Shine Effect */}
//           <span className="absolute inset-0 rounded-full overflow-hidden">
//             <span className="absolute top-0 left-[-75%] w-1/2 h-full bg-white/20 skew-x-[-20deg] animate-[shine_3s_linear_infinite]"></span>
//           </span>
//         </button>
//       </form>
//     </div>
//   );
// };

// export default GptSearchBar;
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "../utils/languageConstants";
import { API_OPTIONS } from "../assets/asserts";
import { addGptMovieResult } from "../utils/gptSlice";
import client from "../utils/openai";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${movie}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS,
    );
    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    const query = searchText.current.value;
    if (!query) return;

    setIsLoading(true);
    let gptMovies = [];

    try {
      //const gptQuery = `Act as a Movie Recommendation system for: ${query}. Suggest 3 names, try if the movie is in bollywood give preference to that and if the query contains the exact name of the movie then give result related to that and then there is no need for 3 name suggestin, comma separated.`;
      const gptQuery = `Role: Movie Recommender. Input: ${query}. 
                Constraints: 
                1. If input = movie name, return that name ONLY.
                2. Else, suggest 3 movies (Prefer Bollywood).
                3. Output format: Comma-separated names only. No intro.`;
      const response = await client.responses.create({
        model: "openai/gpt-oss-20b",
        input: gptQuery,
      });
      gptMovies = response.output_text.split(",").map((m) => m.trim());
    } catch (error) {
      gptMovies = ["Raaz", "1920", "Ek Thi Daayan"];
    }

    const tmdbResults = await Promise.all(
      gptMovies.map((movie) => searchMovieTMDB(movie)),
    );
    dispatch(
      addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults }),
    );
    setIsLoading(false);
  };

  return (
    <div className="flex justify-center items-center w-full pt-[10%] px-4  bg-gray-900 h-screen">
      {/* The Glow Container */}
      <div className="relative w-full max-w-3xl group">
        {/* Lovely Background Aura */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-500 to-red-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

        <form
          className="relative flex items-center bg-black/60 backdrop-blur-2xl rounded-full p-2 border border-white/10 shadow-2xl"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Magic Icon */}
          <span className="pl-5 text-xl">✨</span>

          <input
            ref={searchText}
            type="text"
            className="flex-grow px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg font-light tracking-wide"
            placeholder={lang[langKey].gptSearchPlaceHolder}
          />

          <button
            disabled={isLoading}
            className={`mr-1 px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2
              ${
                isLoading
                  ? "bg-white/10 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black hover:bg-red-600 hover:text-white shadow-xl active:scale-95"
              }
            `}
            onClick={handleGptSearchClick}
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              lang[langKey].search
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GptSearchBar;
