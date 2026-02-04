import React from "react";

function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-md fixed top-0 left-0 w-full z-50">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold text-blue-400">Boirose</h1>
        <ul className="hidden md:flex space-x-6 text-lg">
          <li className="hover:text-blue-400 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-400 cursor-pointer transition">Projects</li>
          <li className="hover:text-blue-400 cursor-pointer transition">About</li>
          <li className="hover:text-blue-400 cursor-pointer transition">Contact</li>
        </ul>

        <button className="md:hidden text-2xl focus:outline-none">☰</button>
      </nav>
    </header>
  );
}

export default Header;