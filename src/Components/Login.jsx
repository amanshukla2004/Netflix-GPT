import Header from "./Header";

import { bgLogin } from "../assets/asserts";
import { useState } from "react";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInFrom = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={bgLogin} />
      </div>

      {/* form starts from here */}
      <form className="fixed w-3/12 my-40 mx-auto right-0 left-0 flex flex-col gap-8  z-50 bg-black/55 backdrop-blur-sm  text-white p-10 ">
        <h1 className="font-bold text-4xl mx-4 p-2 w-full text-white/80">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignInForm && <input
          type="text"
          placeholder="Name"
          autoComplete="name"
          className="mx-4 p-4 bg-gray-500/40 rounded-lg"
        />}
        <input
          type="text"
          placeholder="Email Address"
          autoComplete="email"
          className="mx-4 p-4 bg-gray-500/40 rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          className="mx-4 p-4 bg-gray-500/40  rounded-lg "
        />
        <button
          className="cursor-pointer mx-4 p-4 bg-red-600/70
        rounded-lg "
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="mx-4 p-4 cursor-pointer" onClick={toggleSignInFrom}>
          {isSignInForm ? "New to Netflix? Sign Up Now" : "Aready registered? Sign In Now"}
          
        </p>
      </form>

      {/* form ends here */}
    </div>
  );
};

export default Login;
