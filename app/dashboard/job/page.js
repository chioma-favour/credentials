"use client";

import Link from "next/link";

export default function Job() {
  return (
    <main className="bg-gray-900 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="bg-gray-800 text-white rounded-3xl w-full max-w-md md:max-w-2xl p-8 flex flex-col space-y-12 shadow-2xl">
        
        {/* ===== PROJECT 1: FOOD WEBSITE ===== */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-green-400">PROJECT</h1>
          <h2 className="text-xl md:text-2xl font-semibold">FOOD WEBSITE</h2>
          <p className="text-base md:text-lg">It sums up every purchased item.</p>
          <p className="text-sm md:text-base">Allows my client to receive orders on WhatsApp.</p>
          <p className="text-sm md:text-base">Displays a popup showing how many food items the customer purchased.</p>
          <p className="text-sm md:text-base">Enables sign-in/sign-out with just Email.</p>
          <p className="text-sm md:text-base">Date created: 6th August 2025</p>
          <Link
            href="https://eatwith-me.vercel.app"
            target="_blank"
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Visit EatwithMe
          </Link>
        </div>

        {/* ===== PROJECT 2: PERFUME WEBSITE ===== */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-green-400">PROJECT</h1>
          <h2 className="text-xl md:text-2xl font-semibold">PERFUME WEBSITE</h2>
          <p className="text-base md:text-lg">It sums up every purchased cologne.</p>
          <p className="text-sm md:text-base">Allows my client to receive orders on WhatsApp.</p>
          <p className="text-sm md:text-base">Shows a popup of how many perfumes the customer purchased.</p>
          <p className="text-sm md:text-base">Enables sign-in/sign-out with just Email.</p>
          <p className="text-sm md:text-base">Customers can call directly for urgent delivery.</p>
          <p className="text-sm md:text-base">Links to the client's social handles via icons in the footer.</p>
          <p className="text-sm md:text-base">Date created: 14th August 2025</p>
          <Link
            href="https://favouritefragrance.vercel.app"
            target="_blank"
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Visit Favourite Fragrance
          </Link>
        </div>

      
        <div className="text-center space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-green-400">PROJECT</h1>
          <h2 className="text-xl md:text-2xl font-semibold">RENT / SHORTLET WEBSITE</h2>
          <p className="text-base md:text-lg">Helps users find and book apartments or shortlets easily.</p>
          <p className="text-sm md:text-base">Displays available listings with images, pricing, and details.</p>
          <p className="text-sm md:text-base">Integrates contact options for quick booking or inquiries.</p>
          <p className="text-sm md:text-base">Built with Next.js and Tailwind CSS for a modern UI.</p>
          <p className="text-sm md:text-base">Date created: 17th October 2025</p>
          <Link
            href="https://rent-puce.vercel.app"
            target="_blank"
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Visit RentSmart
          </Link>
        </div>

      </div>
    </main>
  );
}
