import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5 py-12">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Contact Us</h1>
        <p className="text-gray-500 text-center mb-8">Get in touch with Wanderly</p>
        <form>
          {/* Username */}
          <div className="mb-5">
            <label className="block font-semibold mb-2">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              className="w-full border border-gray-300 rounded-lg p-3"
              required/>
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block font-semibold mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-lg p-3"
              required
              minLength="8"/>
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label className="block font-semibold mb-2">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full border border-gray-300 rounded-lg p-3"
              required
              minLength="8"/>
          </div>

          {/* Phone Number */}
          <div className="mb-6">
            <label className="block font-semibold mb-2">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter 10 digit phone number"
              className="w-full border border-gray-300 rounded-lg p-3"
              pattern="[0-9]{10}"
              maxLength="10"
              required/>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;