import React from "react";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <>
      {/* HEADER */}
      <section className="bg-gray-100 py-16 text-center">
        <p className="text-blue-600 font-bold">
          EXPLORE
        </p>
        <h1 className="text-4xl font-bold mt-3">
          Popular Destinations
        </h1>
        <p className="text-gray-600 mt-4">
          Find your next unforgettable adventure.
        </p>
      </section>

      {/* DESTINATIONS */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {/* Goa */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80"
              alt="Goa"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Goa
              </h2>
              <p className="text-gray-600 mt-2">
                Beaches, sunsets and unforgettable coastal adventures.
              </p>
              <p className="font-bold mt-4">
                ⭐ 4.8 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>

          {/* Paris */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
              alt="Paris"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Paris
              </h2>
              <p className="text-gray-600 mt-2">
                Romance, culture, art and iconic landmarks.
              </p>
              <p className="font-bold mt-4">
                ⭐ 4.9 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>

          {/* Switzerland */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80"
              alt="Switzerland"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Switzerland
              </h2>
              <p className="text-gray-600 mt-2">
                Mountains, lakes and breathtaking natural beauty.
              </p>
              <p className="font-bold mt-4">
                ⭐ 5.0 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>

          {/* Bali */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"
              alt="Bali"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Bali
              </h2>
              <p className="text-gray-600 mt-2">
                Tropical beaches, temples and peaceful landscapes.
              </p>
              <p className="font-bold mt-4">
                ⭐ 4.8 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>

          {/* Dubai */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
              alt="Dubai"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Dubai
              </h2>
              <p className="text-gray-600 mt-2">
                Luxury, adventure and incredible modern architecture.
              </p>
              <p className="font-bold mt-4">
                ⭐ 4.7 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>

          {/* Japan */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
              alt="Japan"
              className="w-full h-60 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold">
                Japan
              </h2>
              <p className="text-gray-600 mt-2">
                Discover ancient traditions and modern city life.
              </p>
              <p className="font-bold mt-4">
                ⭐ 4.9 / 5
              </p>
              <Link
                to="/contact"
                className="block text-center bg-blue-600 text-white py-2 rounded-lg mt-5"
              >
                Plan Trip
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white text-center py-16">
        <h2 className="text-3xl font-bold">
          Ready for Your Next Adventure?
        </h2>
        <Link
          to="/contact"
          className="inline-block bg-white text-blue-600 px-7 py-3 rounded-full font-bold mt-6"
        >
          Plan Your Trip
        </Link>
      </section>
    </>
  );
};

export default Services;