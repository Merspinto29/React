import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      {/* HEADER */}
      <section className="bg-gray-100 py-16 text-center">
        <p className="text-blue-600 font-bold">ABOUT WANDERLY</p>
        <h1 className="text-4xl font-bold mt-3">Travel. Explore. Remember.</h1>
        <p className="text-gray-600 mt-4">We make discovering the world simple and exciting.</p>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
            alt="Travel"
            className="rounded-2xl shadow-lg w-full"/>

          <div>
            <p className="text-blue-600 font-bold">OUR STORY</p>
            <h2 className="text-4xl font-bold mt-3"> We Believe Every Journey Matters</h2>
            <p className="text-gray-600 mt-5 leading-7">
              Wanderly was created for people who love discovering
              new places, experiencing different cultures and making
              unforgettable memories.</p>

            <p className="text-gray-600 mt-4 leading-7">
              Our goal is to make travel planning simple, inspiring
              and accessible for everyone.</p>

            <Link to="/services" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full mt-6">Explore Destinations</Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-gray-100 py-20 px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Our Values</h2>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-8 rounded-xl text-center shadow">
            <div className="text-4xl">❤️</div>
            <h3 className="text-xl font-bold mt-4">Passion</h3>
            <p className="text-gray-600 mt-3">We love travel and want you to experience the best of it.</p>
          </div>

          <div className="bg-white p-8 rounded-xl text-center shadow">
            <div className="text-4xl">🌎</div>
            <h3 className="text-xl font-bold mt-4">Adventure</h3>
            <p className="text-gray-600 mt-3">Every destination offers a new story waiting to be discovered.</p>
          </div>

          <div className="bg-white p-8 rounded-xl text-center shadow">
            <div className="text-4xl">🤝</div>
            <h3 className="text-xl font-bold mt-4">Trust</h3>
            <p className="text-gray-600 mt-3">We believe in creating reliable and enjoyable experiences.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;