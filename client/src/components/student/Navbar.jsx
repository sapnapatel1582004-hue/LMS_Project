import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";
import { ThemeContext } from "../../context/ThemeContext";
import axios from "axios";
import { toast } from "react-toastify";
import Logger from "../Logger";
import { Sun, Moon } from "lucide-react"; // dark mode icons

const Navbar = () => {
  const isCourseListPage = location.pathname.includes("/course-list");
  const { navigate, isEducator, backendUrl, setIsEducator, getToken } = useContext(AppContext);
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  const becomeEducator = async () => {
    try {
      if (isEducator) {
        navigate('/educator');
        return;
      }
      const token = await getToken();
      const { data } = await axios.get(backendUrl + '/api/educator/update-role', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (data.success) {
        setIsEducator(true);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-3 
        ${isCourseListPage ? "bg-white dark:bg-gray-900" : "bg-cyan-100/70 dark:bg-gray-800"} 
        text-gray-800 dark:text-gray-100`}
    >

 <img
  onClick={() => navigate('/')}
  src={assets.logo}
  alt="Logo"
  className="w-40 sm:w-40 lg:w-44 h-auto cursor-pointer hidden dark:block"
/>
<img
  onClick={() => navigate('/')}
  src={assets.logo_dark}
  alt="Logo Dark"
  className="w-40 sm:w-40 lg:w-44 h-auto cursor-pointer dark:hidden"
/>



      <div className="hidden md:flex items-center gap-5">
        {/* <Logger /> */}
        {user && (
          <div className="flex items-center gap-5">
            <button onClick={becomeEducator}>
              {isEducator ? "Educator Dashboard" : "Become Educator"}
            </button>
            <Link to="/my-enrollments">My Enrollments</Link>
          </div>
        )}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            Create Account
          </button>
        )}
      </div>

      <div className="md:hidden flex items-center gap-3 text-gray-500 dark:text-gray-100">
        {user && (
          <div className="flex items-center gap-2 max-sm:text-xs">
            <button onClick={becomeEducator}>
              {isEducator ? "Educator Dashboard" : "Become Educator"}
            </button>
            <Link to="/my-enrollments">My Enrollments</Link>
          </div>
        )}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        {user ? (
          <UserButton />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
