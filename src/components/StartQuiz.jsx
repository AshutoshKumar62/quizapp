/* eslint-disable react-hooks/purity */
import React from "react";
import { Link, useNavigate } from "react-router-dom";
const BackgroundParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 opacity-40">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 h-0.5 bg-cyan-300 rounded-full shadow-lg shadow-cyan-500/50 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 3 + 2}s`,
          }}
        />
      ))}
    </div>
  </div>
);

const StartQuiz = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <BackgroundParticles />
      <div className="absolute top-10 left-10 w-12 h-12 border-2 border-cyan-400 rounded-full opacity-70"></div>
      <div className="absolute top-1/4 left-0 w-full h-1/2">
        <div className="absolute top-0 left-[-50px] w-[150%] h-full border-t border-cyan-500/50 rounded-full transform -rotate-12 opacity-50"></div>
      </div>
      <div className="absolute bottom-10 right-10">
        <div className="w-14 h-14 border-2 border-cyan-500 rounded-full opacity-70"></div>
        <div className="w-8 h-8 border-2 border-cyan-500 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-70"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center text-center">
        <h1
          className="text-6xl md:text-8xl font-extrabold mb-4"
          style={{
            backgroundImage: "linear-gradient(to right, #4FD1C5, #2B6CB0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Quizard AI
        </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10">
            Generate Quiz With AI
          </p>
          <button
          onClick={()=>navigate("/CodeInput")}
            className="px-8 py-3 text-base font-semibold rounded-full transition duration-300 shadow-lg scale-115 cursor-pointer"
            style={{
              background: "linear-gradient(to right, #4FD1C5, #3182CE)",
              boxShadow: "0 4px 15px rgba(50, 150, 250, 0.4)",
            }}
          >
            Start Generating Quiz
          </button>
       
      </div>
    </div>
  );
};

export default StartQuiz;
