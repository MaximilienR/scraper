import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Scraper from "./components/Scraper";
import Login from "./components/Login";
import Doc from "./components/Doc";
import Register from "./components/Register";
import Erro from "./components/Erro";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "scraper", element: <Scraper /> },
      { path: "login", element: <Login /> },
      {path : "doc", element: <Doc />},
      {path:"register", element: <Register />},
      { path: "*", element: <Erro /> },
    ],
  },
]);

export default router;
