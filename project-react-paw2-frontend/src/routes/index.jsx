import { createBrowserRouter, redirect } from "react-router";
import PublicLayout from "../layouts/PublicLayouts";
import ProtectedLayout from "../layouts/ProtectedLayout";
import http from "../utils/http";

const router = createBrowserRouter([
  {
    id: "root-user",
    path: "/home",
    Component: ProtectedLayout,
    loader: async () => {
      const token = localStorage.getItem("paw2-auth-token");
      const userString = localStorage.getItem("paw2-auth-user");

      if (!token || !userString) {
        return redirect("/login");
      }

      try {
        const currentUser = JSON.parse(userString);
        const response = await http.get("/fakultas");
        const fakultas = response.data?.data ?? [];

        return { currentUser, fakultas };
      } catch {
        return redirect("/login");
      }
    },
    children: [
      {
        index: true,
        lazy: async () => {
          const module = await import("../pages/Home.jsx");
          return { Component: module.default };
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
        path: "about",
        lazy: async () => {
          const module = await import("../pages/About.jsx");
          return { Component: module.default };
        },
      },
      {
        path: "register",
        lazy: async () => {
          const module = await import("../register/Register.jsx");
          return { Component: module.default };
        },
      },
      {
        path: "login",
        lazy: async () => {
          const module = await import("../login/Login.jsx");
          return { Component: module.default };
        },
      },
    ],
  },
]);

export default router;
