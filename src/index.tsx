import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Optional: fade-in effect for hero
  const [fadeIn, setFadeIn] = useState(false);
  useEffect(() => {
    setTimeout(() => setFadeIn(true), 200);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">LaunchYourWeb365</h1>

          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-6">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">About</li>
            <li className="hover:text-yellow-400 cursor-pointer">Services</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden bg-yellow-400 text-black px-3 py-2 rounded-md"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <ul className="md:hidden bg-gray-800 px-6 py-4 space-y-4">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">About</li>
            <li className="hover:text-yellow-400 cursor-pointer">Services</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>
        )}
      </nav>

      {/* Hero Section */}
      <header
        className="flex-grow bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{
          backgroundImage: "url('/bg-hero.png')",
          minHeight: "100vh",
        }}
      >
        <div
          className={`bg-black bg-opacity-50 p-8 rounded-xl max-w-2xl transform transition-all duration-1000 ${
            fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Build Stunning Websites in Days, Not Weeks 🚀
          </h2>
          <p className="text-lg text-gray-200 mb-6">
            LaunchYourWeb365 helps you turn your business idea into a
            high-performing, professional online presence — fast.
          </p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg transition transform hover:scale-105">
            Get Started
          </button>
        </div>
      </header>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4">
        <p>
          &copy; {new Date().getFullYear()} LaunchYourWeb365. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
