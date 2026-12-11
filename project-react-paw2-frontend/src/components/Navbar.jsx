import { NavLink } from "react-router";
import ThemeSwap from "./ThemeSwap";
import { Bell, Logs, Menu, Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav>
      {/* <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink> */}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <Menu />
            </div>
            <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <NavLink className="" to="/">
                  HOMEPAGE
                </NavLink>
              </li>
              <li>
                <NavLink className="" to="/about">
                  ABOUT PAGE
                </NavLink>
              </li>
              <li>
                <NavLink className="" to="/register">
                  REGISTER
                </NavLink>
              </li>
              <li>
                <NavLink className="" to="/login">
                  LOGIN
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-xl">PAW II</a>
        </div>
        <div className="navbar-end">
          <button className="btn btn-ghost btn-circle">
            <Search />
          </button>
          <button className="btn btn-ghost btn-circle">
            <div className="indicator">
              <Bell />
            </div>
          </button>
          <ThemeSwap />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
