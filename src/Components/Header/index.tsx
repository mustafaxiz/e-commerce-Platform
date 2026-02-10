import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { FaUserCircle, FaBars, FaGripHorizontal, FaCog, FaShoppingCart, FaInfoCircle } from "react-icons/fa";

export default function Header() {

  
const [nowPage, setNowPage] = useState("Products");


const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});


  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  },[darkMode]);

  return (
    <>
      <div className="w-full p-3 mb-8 bg-white border-b dark:border-none border-gray-400 dark:bg-zinc-800 text-black dark:text-white">
        <nav className="flex items-center justify-between w-full">

          <div className="flex items-center gap-2 flex-1">
          <Link to="/Profile" className="flex text-gray-400">
          <FaUserCircle className="text-2xl mt-1 ml-8 cursor-pointer" />
          </Link>


          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 mt-2 h-6 w-6 cursor-pointer"
          >
            {darkMode ? (
              <SunIcon className="text-2xl text-yellow-300" />
            ) : (
              <MoonIcon className="text-2xl dark:text-white" />
            )}
          </button>
          </div>


          <div className="hidden md:flex justify-center items-center gap-6 text-lg text-gray-800 dark:text-white">
            <NavLink
              to="/Container"
              onClick={() => setNowPage("Products")}
              className={({ isActive }) => `${ isActive ? "border-b-2 border-cyan-500 dark:border-b-2 dark:border-cyan-400" : "bg-none"} p-0 transition-all duration-100`}>
              Products
            </NavLink>


            <NavLink
              to="/Home"
              onClick={() => setNowPage("Home")}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 border-cyan-500 dark:border-b-2 dark:border-cyan-400"
                    : "bg-none"
                } transition-all duration-100`
              }
            >
              Home
            </NavLink>


            <NavLink
              to="/ContactUs"
              onClick={() => setNowPage("ContactUs")}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-2 border-cyan-500 dark:border-b-2 dark:border-cyan-400"
                    : "bg-none"
                } transition-all duration-100`
              }
            >
              Contact Us
            </NavLink>
          </div>

          <div className="flex justify-end flex-1">
          <Link
            to="/SignUp"
            className="flex ml-auto mr-8 text-white bg-cyan-600 hover:bg-cyan-700 dark:bg-emerald-700 dark:hover:bg-emerald-600 rounded-md"
          >
            Sign Up
          </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
