import Login from "./Login";
import Browse from "./Browse";
import MovieDetail from "./MovieDetail";

import { createBrowserRouter, useNavigate } from "react-router-dom";
import { RouterProvider } from "react-router-dom";


// can be created in individual file and then be imported here

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/browse",
    element: <Browse />,
  },
  {
    path: "/movie/:movieId",
    element: <MovieDetail />,
  },
]);

// routing ends here

const Body = () => {
  

  

  return (
    <div>
      <RouterProvider router={appRouter} />
    </div>
  );
};

export default Body;
