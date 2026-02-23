import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="pt-[15%] px-24 absolute text-white bg-gradient-to-r from-black/100 w-screen h-screen aspect-video ">
      <h1 className="text-6xl font-bold ">{title}</h1>
      <p className="py-8 text-lg w-1/3 "> {overview}</p>
      <div className="flex gap-5">
        <button
          className="flex items-center justify-center gap-2
                   bg-white/40 text-black
                   px-7 py-3
                   text-xl font-semibold

                   rounded-lg
                   shadow-md
                   transition-all duration-500
                   hover:scale-[1.08]
                   hover:opacity-60
                   "
        >
          ▶ Play
        </button>
        <button
          className="flex items-center justify-center gap-2
                   bg-gray-600/40 text-white
                   px-7 py-3
                   text-xl font-semibold

                   rounded-lg
                   shadow-md
                   transition-all duration-500
                   hover:scale-[1.08]
                   "
        >
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
