"use client";

import Link from "next/link";

export default function Cred() {
  return (
    <main className="bg-gray-900 min-h-screen flex items-center justify-center px-4">
      <div className="bg-gray-800 text-white rounded-3xl w-full max-w-md md:max-w-lg p-8 flex flex-col justify-center shadow-2xl space-y-10">
        
        
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-green-400">
            CERTIFICATE OF PROFICIENCY
          </h1>
          <p className="text-lg md:text-xl font-medium">IN WEB DEVELOPMENT</p>
          <p className="text-sm md:text-base">Date: 4th Sept, 2024</p>
          <p className="text-sm md:text-base">DIMCONNECT</p>
          <p className="text-sm md:text-base">RC:1420160</p>
          <Link 
            href="https://www.dimconnect.com.ng" 
            target="_blank" 
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Website
          </Link>
        </div>

  
        <div className="text-center space-y-2">
          <h2 className="text-lg md:text-xl font-semibold text-green-300">STUDENT OF COMPUTER SCIENCE (B.Sc)</h2>
          <p className="text-sm md:text-base">2022 - 2026</p>
          <p className="text-sm md:text-base">CHUKWUEMEKA ODUMEGWU OJUKWU UNIVERSITY</p>
          <Link 
            href="https://www.coou.edu.ng" 
            target="_blank" 
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Website
          </Link>
          <p className="text-sm md:text-base">STUDENT IN MAKING</p>
        </div>

      
        <div className="text-center space-y-2">
          <h2 className="text-lg md:text-xl font-semibold text-green-300">EARLY CODE</h2>
          <p className="text-sm md:text-base">IT / FULL-STACK DEVELOPMENT</p>
          <Link 
            href="https://www.earlycode.net" 
            target="_blank" 
            className="text-blue-400 hover:underline text-sm md:text-base"
          >
            Website
          </Link>
        </div>

      </div>
    </main>
  );
}
