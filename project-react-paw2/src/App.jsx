import React from "react";
import { Routes, Route } from "react-router-dom";

import Counter from "./components/Counter";
import ThemeSwap from "./components/ThemeSwap";
import Register from "./register/Register";
import Login from "./login/Login";

const Home = () => {
  return (
    <div>
      <h1 className="p-5">Hello React</h1>

      <div className="p-5">
        <button className="btn btn-primary">Button</button>
      </div>

      <div className="p-5">
        <Counter />
      </div>

      <div className="p-5">
        <ThemeSwap />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default App;
