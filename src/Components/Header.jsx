import { netflixLogo } from "../assets/asserts";

const Header = () => {
  return (
    <div
      className="fixed top-0 left-0 w-full z-50 
                    bg-gradient-to-b 
                    from-black 
                    to-transparent 
                    px-6 py-4 flex items-center "
    >
      <img
        className="w-20 md:w-28 lg:w-44"
        src={netflixLogo}
        alt="netflix-logo"
      />
    </div>
  );
};

export default Header;

// this is done on 21-02-2026
