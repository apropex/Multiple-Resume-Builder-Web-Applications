import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import Dashboard from "../pages/Home/Dashboard";
import LandingPage from "../pages/LandingPage";
import EditResume from "../pages/ResumeUpdate/EditResume";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: LandingPage,
      },
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "resume/:resumeId",
        Component: EditResume,
      },
      {
        path: "login",
        element: <Login setCurrentPage={() => {}} />,
      },
      {
        path: "login",
        element: <Signup setCurrentPage={() => {}} />,
      },
    ],
  },
]);
