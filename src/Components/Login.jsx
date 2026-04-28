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
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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

    setIsLoading(true);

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
              "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png?_=20201013161117",
          })
            .then(() => {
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
              setIsLoading(false);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage);
          setIsLoading(false);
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
          setIsLoading(false);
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

          <div className="relative">
            <input
              ref={password}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              autoComplete="current-password"
              className="w-full p-4 bg-gray-600/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.644C3.413 8.133 7.244 4.5 12 4.5c4.757 0 8.587 3.633 9.963 7.178.07.207.07.431 0 .639C20.587 15.867 16.757 19.5 12 19.5c-4.756 0-8.587-3.633-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              )}
            </span>
          </div>

          {errorMessage && (
            <p className="text-red-400 font-semibold">{errorMessage}</p>
          )}

          <button
            onClick={handleButtonClick}
            disabled={isLoading}
            className={`bg-red-600 hover:bg-red-700 transition duration-300 p-4 rounded-lg font-semibold flex items-center justify-center gap-2 ${isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{isSignInForm ? "Signing In..." : "Signing Up..."}</span>
              </>
            ) : (
              isSignInForm ? "Sign In" : "Sign Up"
            )}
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
