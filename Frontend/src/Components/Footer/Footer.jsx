import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              🌍 Wanderly
            </h2>

            <p className="text-gray-400 leading-7 max-w-sm">
              Discover more. Travel further. Your next adventure
              starts with Wanderly.
            </p>
          </div>


          {/* LINKS */}
          <div>
            <h3 className="font-bold text-lg mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/about" className="hover:text-white">About</Link>
              <Link to="/services" className="hover:text-white">Services</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-lg mb-5">Contact Us</h3>
            <div className="text-gray-400 space-y-3">
              <p>📧 wanderly@gmail.com</p>
              <p>📞 +91 9999999999</p>
              <p>📍 Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center">
          <p className="text-gray-500">
            © 2026 Wanderly. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;