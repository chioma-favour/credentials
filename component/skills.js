"use client";

import Link from "next/link";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaFire } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs } from "react-icons/si";

const CircularSkill = ({ label, percent }) => {
  const radius = 50;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset =
    circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
        
        <circle
          stroke="#374151" 
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        
        <circle
          stroke="url(#gradient)" 
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
      <p className="mt-2 font-semibold text-base md:text-lg text-gray-100">{label}</p>
      <p className="text-sm md:text-base text-green-400 font-medium">{percent}%</p>
    </div>
  );
};

export default function Skills() {
  const skills = [
    { label: "HTML", percent: 95, icon: <FaHtml5 /> },
    { label: "CSS", percent: 90, icon: <FaCss3Alt /> },
    { label: "JavaScript", percent: 85, icon: <FaJs /> },
    { label: "React", percent: 90, icon: <FaReact /> },
    { label: "Next.js", percent: 85, icon: <SiNextdotjs /> },
    { label: "Tailwind", percent: 95, icon: <SiTailwindcss /> },
    { label: "Firebase", percent: 80, icon: <FaFire /> },
  ];

  return (
    <section id="skills" className="py-16 bg-gray-900 text-gray-200">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-green-400 tracking-wide">
          My Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8 justify-items-center">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-green-300 hover:scale-105 transform transition duration-300"
            >
              <div className="text-4xl md:text-5xl mb-2 text-green-400 shadow-lg p-2 rounded-full bg-gray-800">
                {skill.icon}
              </div>
              <CircularSkill label={skill.label} percent={skill.percent} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

