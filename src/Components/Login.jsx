import Header from "./Header";

import { bgLogin } from "../assets/asserts";

const Login = () => {
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={bgLogin} />
      </div>

      {/* form starts from here */}
      <form className="fixed w-3/12 my-40 mx-auto right-0 left-0 flex flex-col gap-8  z-50 bg-black/55 backdrop-blur-sm  text-white p-10 ">
        <h1 className="font-bold text-4xl mx-4 p-2 w-full text-white/80">
          Sign in
        </h1>
        <input
          type="text"
          placeholder="Email Address"
          className="mx-4 p-4 bg-gray-500/40 rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="mx-4 p-4 bg-gray-500/40  rounded-lg "
        />
        <button
          className="mx-4 p-4 bg-red-600/70
        rounded-lg "
        >
          Sign in
        </button>
        <p className="mx-4 p-4">New to Netflix? <span> SignUp NOW!!!</span></p>
      </form>

      {/* form ends here */}
    </div>
  );
};

export default Login;
