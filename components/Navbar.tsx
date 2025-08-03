"use client";

import { FiSearch, FiBell, FiMessageSquare, FiLogOut } from "react-icons/fi";
import { currentUser } from "@/constants/currentUser";
import Image from "next/image";
import { useState } from "react";
import LogoutModal from "@/components/auth/LogoutModal";

const Navbar = () => {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <>
      <header className="w-full md:border-l-2 md:border-gray-900 flex justify-between items-center top-0 px-4 py-3 text-[#ff5722] md:text-[#fff] md:bg-[#ff5722] md:shadow-md rounded-lg">
        {/* Left - Search */}
        <div className="hidden md:flex items-center gap-2 bg-white text-gray-700 px-3 py-1 rounded-md w-full max-w-xs">
          <FiSearch className="text-xl" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent focus:outline-none w-full text-sm"
          />
        </div>

        {/* Right - Icons and User Info */}
        <div className="flex items-center gap-6 justify-end w-full md:w-auto">
          {/* Message Icon */}
          <button className="relative">
            <FiMessageSquare className="text-2xl" />
            <span className="absolute -top-2 -right-2 text-white w-5 h-5 bg-red-600 text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Bell Icon */}
          <button className="relative">
            <FiBell className="text-2xl" />
            <span className="absolute -top-2 -right-2 text-white w-5 h-5 bg-red-600 text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* User Info */}
          <div className="hidden md:flex flex-col text-sm text-right">
            <span className="font-semibold">{currentUser.name}</span>
            <span className="text-xs opacity-80">{currentUser.role}</span>
          </div>

          {/* Avatar with Logout Trigger */}
          <button onClick={() => setIsLogoutOpen(true)} className="relative">
            <Image
              src={currentUser.avatarUrl}
              alt="avatar"
              width={40}
              height={40}
              className="w-9 h-9 rounded-full object-cover border-2 border-white"
            />
            <FiLogOut className="absolute -bottom-2 -right-2 text-[#ff5722] bg-white rounded-full p-1 text-lg shadow-md" />
          </button>
        </div>
      </header>

      {/* Logout Modal */}
      <LogoutModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
    </>
  );
};

export default Navbar;
