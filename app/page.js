"use client";

import Navbar from "@/component/Navbar";
import Skills from "@/component/skills";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-4 md:px-0 bg-gradient-to-b from-gray-900 to-gray-800">
        <h1 className="text-5xl md:text-6xl font-extrabold text-green-400 mb-4 tracking-wide">
          Welcome to My Portfolio
        </h1>
        <p className="text-gray-300 text-lg md:text-xl">
          Web Developer | React | Next.js | Tailwind CSS
        </p>
      </section>

      {/* Skills Section */}
      <Skills />

      {/* Optional Footer */}
      <footer className="text-center py-8 text-gray-400 bg-gray-800">
        &copy; {new Date().getFullYear()} Chioma Favour. All rights reserved.
      </footer>
    </main>
  );
}
