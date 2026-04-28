import React from "react";

const ShimmerCard = () => {
  return (
    <div className="w-36 md:w-48 h-52 md:h-72 bg-gray-800 rounded-md animate-pulse m-2 flex-shrink-0">
      <div className="w-full h-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer rounded-md"></div>
    </div>
  );
};

const Shimmer = () => {
  return (
    <div className="px-6 bg-black">
      <div className="flex flex-col gap-8 -mt-20 relative z-30">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex flex-col gap-4">
            <div className="h-8 w-48 bg-gray-800 rounded-md animate-pulse"></div>
            <div className="flex overflow-x-hidden">
              {[1, 2, 3, 4, 5, 6].map((m) => (
                <ShimmerCard key={m} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shimmer;
