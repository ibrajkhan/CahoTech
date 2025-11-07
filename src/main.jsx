import "./index.css";

import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import React from "react";
import ReactDOM from "react-dom/client";

import Caho from "./Caho.jsx";
import Onspot from "./Onspot.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Caho />,
  },
  {
    path: "/onspot",
    element: <Onspot />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
