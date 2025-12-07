/* eslint-disable react-hooks/purity */
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import CategoryGrid from "./CategoryGrid";
// import QuizCard from "./QuizCard";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen bg-[#431578] text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/40 rounded-full"
            style={{
              width: "4px",
              height: "4px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-40 pb-32 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="backdrop-blur-lg border-x border-b border-white/10 rounded-2xl p-10 text-center shadow-sm">
            <h1 className="text-4xl font-extrabold text-yellow-400 mb-4">
              Create Quiz
            </h1>
            <p className="text-lg font-semibold mb-6">
              Create interactive quizzes in minutes with our online quiz maker
            </p>
            
              <button
              onClick={()=>navigate("Playpage")}
               className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer
                px-6 py-2 rounded-lg font-bold"> Create Quiz
              </button>
           
          </div>

          <div className="backdrop-blur-lg border-x border-b border-white/10 rounded-2xl p-10 text-center shadow-lg">
            <h1 className="text-4xl font-extrabold text-yellow-400 mb-4">
              Quizard AI
            </h1>
            <p className="text-lg font-semibold mb-6">
              Create quizzes instantly with AI — just enter a topic and get
              engaging questions in seconds!
            </p>

            
            <button
              onClick={() => navigate("/startQuiz")}
              className="bg-yellow-400 cursor-pointer hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold"
            >
              Generate Quiz
            </button>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center py-12 bg-white">
        <div className="bg-[#431578] w-[90%] md:w-[85%] rounded-3xl p-10 shadow-2xl flex justify-center">
          <div className="border border-white/50 rounded-2xl px-6 py-4 flex items-center gap-4 md:gap-6">
            <input
              type="text"
              placeholder="Enter Game Code"
              className="bg-white px-4 py-3 w-60 md:w-80 rounded-xl text-black font-semibold outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 cursor-pointer text-white font-bold px-6 py-3 rounded-xl">
              Join Game
            </button>
          </div>
        </div>
      </div>
      {/* <QuizCard/> */}
      <CategoryGrid/>
    </div>
  );
};

export default Home;
