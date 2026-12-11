import { createBrowserRouter } from "react-router";
import PublicLayout from "../layouts/PublicLayouts";
import ProtectedLayout from "../layouts/ProtectedLayout";

const router = createBrowserRouter([
  {
    path: "/home",
    Component: ProtectedLayout,
    children: [
        {
        index: true,
        lazy: async () => {
          const module = await import("../pages/Home.jsx");
          
          return { 
            Component: module.default 
          };
        },
      },
    ],
  },
  
  {
    path: "/",
    Component: PublicLayout,
    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import("../login/Login.jsx");
          
          return { Component: module.default };
        },
      },
      {
        path: "/about",
        lazy: async () => {
          const module = await import("../pages/About.jsx");
          return { Component: module.default };
        },
      },
      {
        path: "/register",
        lazy: async () => {
          const module = await import("../register/Register.jsx");
          return { Component: module.default };
        },
      },
      {
        path: "/login",
        lazy: async () => {
          const module = await import("../login/Login.jsx");
          return { Component: module.default };
        },
      },
    ],
  },
]);

export default router;
