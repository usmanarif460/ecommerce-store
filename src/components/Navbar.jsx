import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import "../index.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = 2; // later connect Zustand/Redux

  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-2xl font-bold text-indigo-600">ShopEase</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-indigo-600">
              Home
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-indigo-600"
            >
              Products
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600">
              Contact
            </Link>
          </div>

          {/* Right Section (Cart + Menu Button) */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link to="/checkout" className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-indigo-600 cursor-pointer" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(true)}>
                <Menu className="h-6 w-6 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Slide-In Menu */}
      <div
        className={`fixed inset-0 z-50 flex transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-white/80 bg-opacity-50 transition-opacity duration-500 ease-in-out"
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Sidebar */}
        <div className="relative bg-white w-64 h-full shadow-lg p-6">
          <button
            className="absolute top-4 right-4"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-6 w-6 text-gray-700" />
          </button>

          <nav className="mt-8 space-y-4">
            <Link
              to="/"
              className="block text-gray-700 hover:text-indigo-600 text-lg"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block text-gray-700 hover:text-indigo-600 text-lg"
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 hover:text-indigo-600 text-lg"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 hover:text-indigo-600 text-lg"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  );
}
