import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root/Root";
import Home from "../Home/Home/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
      }
    ]
  },
]);

export default router;