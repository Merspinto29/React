import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section
        className="h-162.5 bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="w-full h-full bg-black/35 flex items-center">

          <div className="max-w-6xl mx-auto px-8 w-full">
            <div className="max-w-2xl text-white">
              <p className="text-lg tracking-widest mb-5">DISCOVER • EXPLORE • WANDER</p>
              <h1 className="text-6xl font-bold leading-tight mb-6">Your Journey<br />Starts Here.</h1>
              <p className="text-xl leading-relaxed mb-8">
                Discover beautiful destinations, unforgettable experiences,
                and stories waiting to be explored.
              </p>

              <Link
                to="/services"
                className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200">
                Explore Destinations →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24 px-6 text-center">
        <p className="text-blue-600 font-semibold tracking-widest mb-3">
          WELCOME TO WANDERLY
        </p>

        <h2 className="text-4xl font-bold mb-6">
          Travel More. Live More.
        </h2>

        <p className="max-w-2xl mx-auto text-gray-600 text-lg leading-8">
          Wanderly makes discovering your next destination simple.
          Find inspiring places, explore new experiences and create
          memories that last a lifetime.
        </p>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold tracking-widest mb-3">
              EXPLORE
            </p>
            <h2 className="text-4xl font-bold">
              Places Worth Visiting
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
                className="w-full h-64 object-cover"
                alt="Paris"
              />
              <div className="p-6">
                <p className="text-blue-600 text-sm font-semibold">
                  EUROPE
                </p>
                <h3 className="text-2xl font-bold mt-2 mb-3">
                  Paris
                </h3>
                <p className="text-gray-600">
                  Experience beautiful streets, amazing food and
                  unforgettable moments.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80"
                className="w-full h-64 object-cover"
                alt="Bali"
              />
              <div className="p-6">
                <p className="text-blue-600 text-sm font-semibold">
                  ASIA
                </p>
                <h3 className="text-2xl font-bold mt-2 mb-3">
                  Bali
                </h3>
                <p className="text-gray-600">
                  Relax among tropical landscapes, beaches and
                  peaceful surroundings.
                </p>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80"
                className="w-full h-64 object-cover"
                alt="New York"
              />
              <div className="p-6">
                <p className="text-blue-600 text-sm font-semibold">
                  AMERICA
                </p>
                <h3 className="text-2xl font-bold mt-2 mb-3">
                  New York
                </h3>
                <p className="text-gray-600">
                  Discover a city full of energy, entertainment
                  and endless possibilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY WANDERLY */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-blue-600 font-semibold tracking-widest mb-3">
              WHY WANDERLY
            </p>
            <h2 className="text-4xl font-bold">
              Everything You Need To Explore
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="p-8">
              <div className="text-5xl mb-5">🌍</div>
              <h3 className="text-xl font-bold mb-3">
                Discover
              </h3>
              <p className="text-gray-600 leading-7">
                Find inspiring destinations and unique places
                around the world.
              </p>
            </div>

            <div className="p-8">
              <div className="text-5xl mb-5">✈️</div>
              <h3 className="text-xl font-bold mb-3">
                Experience
              </h3>
              <p className="text-gray-600 leading-7">
                Turn every trip into an unforgettable experience
                filled with adventure.
              </p>
            </div>

            <div className="p-8">
              <div className="text-5xl mb-5">📸</div>

              <h3 className="text-xl font-bold mb-3">
                Remember
              </h3>

              <p className="text-gray-600 leading-7">
                Create beautiful memories that you will carry
                with you forever.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-gray-900 text-white py-24 px-6 text-center">

        <h2 className="text-4xl font-bold mb-5">
          Ready To Start Your Journey?
        </h2>

        <p className="text-gray-300 text-lg mb-8">
          Your next adventure could be closer than you think.
        </p>

        <Link
          to="/contact"
          className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200"
        >
          Get Started →
        </Link>

      </section>

    </div>
  );
};

export default Home;