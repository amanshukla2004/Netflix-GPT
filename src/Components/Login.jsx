import Header from "./Header";

import { bgLogin } from "../assets/asserts";
import { useRef, useState } from "react";
import { checkValidData } from "../utils/validate";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInFrom = () => {
    setIsSignInForm(!isSignInForm);
  };

  const email = useRef(null);
  const password = useRef(null);
  const [errorMessage, setErrorMessage] = useState();

  //
  const handleButtonClick = () => {
    console.log(email);
    console.log(password);
    console.log(email.current.value);
    console.log(password.current.value);

    // validate the form data
    const message = checkValidData(email.current.value, password.current.value);
    console.log(message);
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
          console.log(user);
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
          // Signed in
          const user = userCredential.user;
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "--" + errorMessage);
        });
    }
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={bgLogin} />
      </div>

      {/* form starts from here */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="fixed w-3/12 my-40 mx-auto right-0 left-0 flex flex-col gap-8  z-50 bg-black/55 backdrop-blur-sm  text-white p-10 "
      >
        <h1 className="font-bold text-4xl mx-4 p-2 w-full text-white/80">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignInForm && (
          <input
            type="text"
            placeholder="Name"
            autoComplete="name"
            className="mx-4 p-4 bg-gray-500/40 rounded-lg"
          />
        )}
        <input
          ref={email}
          type="text"
          placeholder="Email Address"
          autoComplete="email"
          className="mx-4 p-4 bg-gray-500/40 rounded-lg"
        />
        <input
          ref={password}
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          className="mx-4 p-4 bg-gray-500/40  rounded-lg "
        />

        {errorMessage && (
          <p className="text-red-400 font-bold text-lg p-4">{errorMessage}</p>
        )}
        <button
          onClick={handleButtonClick}
          className="cursor-pointer mx-4 p-4 bg-red-600/70
        rounded-lg "
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="mx-4 p-4 cursor-pointer" onClick={toggleSignInFrom}>
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Aready registered? Sign In Now"}
        </p>
      </form>

      {/* form ends here */}
    </div>
  );
};

export default Login;
