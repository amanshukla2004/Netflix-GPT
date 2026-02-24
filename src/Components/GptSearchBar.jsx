import React from "react";
import lang from "../utils/languageConstants";
import { useSelector } from "react-redux";

const GptSearchBar = () => {

    const langKey = useSelector(store => store.config.lang); 
  return (
    <div className=" bg-gray-800 flex justify-center items-center w-screen h-screen">
      <form className=" w-1/2 bg-black/40 rounded-4xl flex justify-between">
        <input
          type="text"
          className="px-6 py-4 m-4  bg-gray-300 w-2/3 rounded-4xl bg-gradient-to-t from-black/70 to-transparent
          "
          placeholder={lang[langKey].gptSearchPlaceHolder}
        ></input>
        <button className="p-4 m-4 w-1/3 bg-red-700 hover:opacity-70 transition-all duration-200  text-white rounded-4xl">{lang[langKey].search}</button>
      </form>
    </div>
  );
};

export default GptSearchBar;
