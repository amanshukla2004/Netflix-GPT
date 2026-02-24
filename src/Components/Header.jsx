//import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { avtaar, netflixLogo } from "../assets/asserts";
import { getAuth, signOut } from "firebase/auth";
import { useSelector } from "react-redux";

import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { toggleGptSearchView } from "../utils/gptSlice";

const Header = () => {
  //after adding redux
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);
  const handleSignOut = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {
        //<Navigate to={"/"} />; what does this do, is this the rplacement for useNavigate
        //navigate("/");
      })
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    // toggle gpt  search
    dispatch(toggleGptSearchView());
  };

  return (
    <div
      className="fixed top-0 left-0 w-full z-50 
                    bg-gradient-to-b 
                    from-black 
                    to-transparent 
                     py-4 flex items-center justify-between "
    >
      <img
        className="w-20 md:w-28 lg:w-44"
        src={netflixLogo}
        alt="netflix-logo"
      />
      {user && (
        <div className="flex p-4 gap-6">
          <button
            className="bg-purple-700/60 px-6 rounded-2xl transition-all duration-200 hover:scale-110 hover:opacity-45 hover:text-white/70
          "
            onClick={handleGptSearchClick}
          >
            GPT search
          </button>
          <img
            alt="avatar"
            src={user?.photoURL || avtaar}
            className="h-15 w-15"
          />
          <button
            onClick={handleSignOut}
            className="font-bold text-2xl text-white"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;

// this is done on 21-02-2026
