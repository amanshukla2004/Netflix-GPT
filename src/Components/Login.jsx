import Header from "./Header";
import { useNavigate } from "react-router-dom";

import { bgLogin } from "../assets/asserts";
import { useRef, useState } from "react";
import { checkValidData } from "../utils/validate";
import { updateProfile } from "firebase/auth";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInFrom = () => {
    setIsSignInForm(!isSignInForm);
  };
  const dispatch = useDispatch();
  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const [errorMessage, setErrorMessage] = useState();

  //
  const handleButtonClick = () => {
    // console.log(email);
    // console.log(password);
    // console.log(email.current.value);
    // console.log(password.current.value);

    // validate the form data
    const message = checkValidData(email.current.value, password.current.value);
    // console.log(message);
    setErrorMessage(message);
    if (message) return;
    //Sign in / Sign Up.

    if (!isSignInForm) {
      // sign up logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;

          updateProfile(user, {
            displayName: name.current.value,
            photoURL:
              "https://images.panda.org/assets/images/downloads/Jan2019/WWF_wallpaper_Jan2019_1440x900.jpg",
          })
            .then(async () => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                }),
              );
              // name and avtaar was null -> to solve that problem below and above are the two soln
              /* console.log(user);
              await user.reload(); */
              //navigate("/browse");
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage);
        });
    } else {
      // sign innnn
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          const user = userCredential.user;
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage);
        });
    }
  };
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Header />

      {/* Background Image */}
      <img
        src={bgLogin}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover -z-20"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 -z-10" />

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full max-w-md 
                   bg-black/60 backdrop-blur-md 
                   text-white 
                   p-8 md:p-10 
                   rounded-2xl 
                   shadow-2xl 
                   flex flex-col gap-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white/90">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>

          {!isSignInForm && (
            <input
              ref={name}
              type="text"
              placeholder="Name"
              autoComplete="name"
              className="p-4 bg-gray-600/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          )}

          <input
            ref={email}
            type="text"
            placeholder="Email Address"
            autoComplete="email"
            className="p-4 bg-gray-600/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <input
            ref={password}
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            className="p-4 bg-gray-600/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          {errorMessage && (
            <p className="text-red-400 font-semibold">{errorMessage}</p>
          )}

          <button
            onClick={handleButtonClick}
            className="bg-red-600 hover:bg-red-700 
                     transition duration-300 
                     p-4 rounded-lg font-semibold"
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>

          <p
            className="cursor-pointer text-gray-300 hover:text-white transition"
            onClick={toggleSignInFrom}
          >
            {isSignInForm
              ? "New to Netflix? Sign Up Now"
              : "Already registered? Sign In Now"}
          </p>
        </form>
      </div>
    </div>
  );
  // return (
  //   <div>
  //     <Header />
  //     <div className="absolute">
  //       <img
  //      className="h-screen w-s object-cover" src={bgLogin} />
  //     </div>

  //     {/* form starts from here */}
  //     <form
  //       onSubmit={(e) => e.preventDefault()}
  //       className="fixed w-full md:w-3/12 my-40 mx-auto right-0 left-0 flex flex-col gap-8  z-50 bg-black/55 backdrop-blur-sm  text-white p-10 rounded-2xl"
  //     >
  //       <h1 className="font-bold text-4xl mx-4 p-2 w-full text-white/80">
  //         {isSignInForm ? "Sign In" : "Sign Up"}
  //       </h1>
  //       {!isSignInForm && (
  //         <input
  //           ref={name}
  //           type="text"
  //           placeholder="Name"
  //           autoComplete="name"
  //           className="mx-4 p-4 bg-gray-500/40 rounded-lg"
  //         />
  //       )}
  //       <input
  //         ref={email}
  //         type="text"
  //         placeholder="Email Address"
  //         autoComplete="email"
  //         className="mx-4 p-4 bg-gray-500/40 rounded-lg"
  //       />
  //       <input
  //         ref={password}
  //         type="password"
  //         placeholder="Password"
  //         autoComplete="current-password"
  //         className="mx-4 p-4 bg-gray-500/40  rounded-lg "
  //       />

  //       {errorMessage && (
  //         <p className="text-red-400 font-bold text-lg p-4">{errorMessage}</p>
  //       )}
  //       <button
  //         onClick={handleButtonClick}
  //         className="cursor-pointer mx-4 p-4 bg-red-600/70
  //       rounded-lg "
  //       >
  //         {isSignInForm ? "Sign In" : "Sign Up"}
  //       </button>
  //       <p className="mx-4 p-4 cursor-pointer" onClick={toggleSignInFrom}>
  //         {isSignInForm
  //           ? "New to Netflix? Sign Up Now"
  //           : "Aready registered? Sign In Now"}
  //       </p>
  //     </form>

  //     {/* form ends here */}
  //   </div>
  // );
};

export default Login;
