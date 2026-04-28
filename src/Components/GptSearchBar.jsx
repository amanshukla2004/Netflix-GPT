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
  const [searchText, setSearchText] = useState("");
  const langKey = useSelector((store) => store.config.lang);


  const suggestions = [
    "90s Bollywood Hits",
    "Psychological Thrillers",
  ];

  const searchMovieTMDB = async (movie) => {
    if (!movie) return null;
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movie
      )}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async (suggestedQuery) => {
    // Determine the query source: either the suggestion chip (string) or the current search box state
    const query = typeof suggestedQuery === "string" ? suggestedQuery : searchText;
    if (!query) return;

    // If it's a suggestion chip, update the input box to show the suggested text
    if (typeof suggestedQuery === "string") {
      setSearchText(suggestedQuery);
    }

    setIsLoading(true);
    let gptMovies = [];

    try {
      const gptQuery = `Act as a professional movie recommendation system. 
      User Query: "${query}"
      
      Instructions:
      1. Analyze the user's intent (genre, mood, era, or specific actors).
      2. Recommend 2 diverse and highly-rated movies that strictly match the query.
      3. If the query is about "Bollywood" or "Indian" cinema, prioritize popular Hindi films.
      4. Output format: Provide ONLY the movie names, separated by commas. 
      5. STRICT RULE: No labels, no numbering, no descriptions, and no introductory text.
      
      Example Output: Inception, Interstellar, The Prestige, Memento, Dunkirk`;

      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile", // Standard Groq model name, or use your preferred one
        messages: [{ role: "user", content: gptQuery }],
      });

      const resultText = response.choices?.[0]?.message?.content || "";
      gptMovies = resultText.split(",").map((m) => m.trim()).filter(m => m.length > 0);
    } catch (error) {
      console.error("GPT Search Error:", error);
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
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            type="text"
            className="flex-grow px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg font-light tracking-wide"
            placeholder={lang[langKey].gptSearchPlaceHolder}
          />

          <button
            disabled={isLoading}
            className={`mr-1 px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2
              ${isLoading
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

        {/* Suggestion Chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleGptSearchClick(suggestion)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-sm transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GptSearchBar;
