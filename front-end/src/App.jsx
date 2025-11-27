
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/auth/Login";
import Home from "./components/Home";
import Jobs from "./components/jobs";
import Browse from "./components/Browse";
import SignUp from "./components/auth/SignUp";
import Profile from "./components/shared/Profile";
import JobDescription from "./components/JobDescription";


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
   {
    path: "/jobs",
    element:<Jobs/>,
  },
  {
    path: "/jobs/description/:id",
    element:<JobDescription/>,
  },
   {
    path: "/browse",
    element: <Browse />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
