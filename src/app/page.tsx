import React from "react";

const Travel = () => {
  return (
    <main className="min-h-screen bg-blue-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-center items-center py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">Travel Explorer</h1>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Discover New Destinations
        </h2>
        <p className="text-gray-600 max-w-xl mb-6">
          Plan your dream vacation with handpicked spots and travel guides from
          around the world.
        </p>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Start Exploring
        </button>
      </section>

      {/* Image + Text */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-12 gap-10">
        <img
          src="ccc.jfif"
          alt="Beach"
          className="w-full md:w-1/2 rounded-lg shadow"
        />
        <div className="max-w-md text-center md:text-left">
          <h3 className="text-2xl font-semibold mb-3">Tropical Beaches</h3>
          <p className="text-gray-600 mb-4">
            Relax on the most beautiful beaches with crystal clear water and
            golden sands.
          </p>
          <button className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            View More
          </button>
        </div>
      </section>
    </main>
  );
};

export default Travel;
