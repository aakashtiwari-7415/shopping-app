import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaOpencart } from "react-icons/fa";


function Navbar() {
  return (
  <div className="flex justify-between items-center p-5 bg-gray-800 text-white  rounded-md p-r-4 w-full m-auto">
    <div className="w-[80%] flex justify-between items-center m-auto">
      <div >
        <NavLink to="/" className="nav-link">
        <img src="logo.png" className="w-16 h-16 bg-transparent" alt="logo" />
        </NavLink>
    </div>

    <div className=" flex space-x-4 text-lg font-semibold gap-7">
        <NavLink to="/" className="text-2xl font-bold hover:text-green-300">
        Home
        </NavLink>
        <NavLink to="/cart" className="text-4xl font-bold hover:text-green-300">
        <FaOpencart />
        </NavLink>
    </div>
      </div>

  </div>
  );
}

export default Navbar;