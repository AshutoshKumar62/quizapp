import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "../assets/logo_light.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const categories = [
    "Fun",
    "Entertainment",
    "Music",
    "Science",
    "Sport",
    "History",
    "Computer Science",
    "Geography",
  ];

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-[#431578] text-white py-4 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden block"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={32} /> : <Menu size={32} />}
        </button>

        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="logo" className="h-8 w-auto" />
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-8 font-bold text-xl">
        <Link to="#" className="hover:text-gray-300">
          Discover
        </Link>
        <Link to="#" className="hover:text-gray-300">
          AI
        </Link>
        <Link to="#" className="hover:text-gray-300">
          Join
        </Link>
        <Link to="#" className="hover:text-gray-300">
          Live Quiz
        </Link>
        <Link to="#" className="hover:text-gray-300">
          Creator
        </Link>

        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 cursor-pointer hover:text-gray-300 font-bold text-xl"
          >
            Category <ChevronDown size={20} />
          </button>

          {open && (
            <div className="absolute left-0 mt-2 bg-white text-black shadow-lg rounded-md py-2 w-40">
              {categories.map((item, index) => (
                <Link
                  key={index}
                  to="#"
                  className="block px-4 py-2 hover:bg-gray-200 text-lg"
                >
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* ✔ Only Login & Register */}
      <div className="hidden md:flex items-center gap-6">
        <Link to="/login" className="hover:text-gray-300 font-bold text-xl">
          Login
        </Link>
        <Link to="/register" className="hover:text-gray-300 font-bold text-xl">
          Register
        </Link>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="absolute top-16 left-0 w-full bg-[#431578] text-white p-6 flex flex-col gap-4 md:hidden z-40 shadow-lg">
          <Link to="#" className="text-xl font-semibold">
            Discover
          </Link>
          <Link to="#" className="text-xl font-semibold">
            AI
          </Link>
          <Link to="#" className="text-xl font-semibold">
            Join
          </Link>
          <Link to="#" className="text-xl font-semibold">
            Live Quiz
          </Link>
          <Link to="#" className="text-xl font-semibold">
            Creator
          </Link>

          <div>
            <p className="font-bold text-2xl mb-2">Category</p>
            {categories.map((item, index) => (
              <Link key={index} className="block px-2 py-1 text-lg">
                {item}
              </Link>
            ))}
          </div>

          {/* ✔ Only Login / Register in Mobile too */}
          <div className="flex flex-col gap-2 mt-3">
            <Link to="/login" className="text-xl font-semibold">
              Login
            </Link>
            <Link to="/register" className="text-xl font-semibold">
              Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
