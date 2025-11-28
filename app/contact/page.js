"use client";
import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contactNumber, message }),
      });

      const data = await res.json();
      setResponse(data.message || data.error);
      setName("");
      setContactNumber("");
      setMessage("");
    } catch (error) {
      setResponse("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen bg-gradient-to-r from-amber-200 to-blue-200">
      {/* Left Side */}
      <div className="flex md:h-screen md:w-1/3 items-center justify-center p-4">
        <Image
          src="/call-center.jpg"
          alt="Contact support"
          width={400}
          height={400}
          className="rounded-lg shadow-lg object-cover"
        />
      </div>

      {/* Right Side */}
      <div className="flex md:h-screen md:w-2/3 items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full sm:w-3/4 md:w-1/2 rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-105"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-teal-500 py-4 flex items-center justify-center text-white text-xl font-semibold shadow-md">
            Contact Us
          </div>

          {/* Form Fields */}
          <div className="flex flex-col space-y-6 justify-center items-center py-10 px-6 bg-gray-50">
            <div className="w-full max-w-xs">
              <label className="block text-gray-700 font-semibold mb-2">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                required
              />
            </div>

            <div className="w-full max-w-xs">
              <label className="block text-gray-700 font-semibold mb-2">Contact Number</label>
              <input
                type="text"
                placeholder="Enter your contact number"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
                required
              />
            </div>

            <div className="w-full max-w-xs">
              <label className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none w-full"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-all duration-300"
            >
              Send Message
            </button>

            {response && (
              <p className="text-center text-green-600 font-semibold mt-2">
                {response}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
