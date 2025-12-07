// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Questions from "./Questions";
// import question1 from "../assets/question1.png";
// import { UserRound } from "lucide-react";

// const Playpage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const quiz = location.state?.quiz || [];

//   return (
//     <div className="min-h-screen bg-slate-950 flex items-center justify-center">
//       <div className="relative z-10 space-y-4">
//         <div className="relative flex justify-center">
//           <img src={question1} alt="quiz" />
//         </div>
//         <h1 className="text-3xl sm:text-4xl font-extrabold text-white text-center">
//           Quiz is Ready!
//         </h1>
//         <div className="pt-4 space-y-4 flex flex-col items-center justify-center">
//           <button
//             onClick={() => navigate("/Page1", { state: { quiz } })}
//             className="px-6 py-3 text-lg font-bold rounded-full bg-violet-950 text-white cursor-pointer"
//           >
//             Play
//           </button>

//           <button className="px-11 py-3 text-lg font-bold rounded-full bg-pink-600 text-white flex cursor-pointer">
//             Play With Friends <UserRound />+
//           </button>

//           <button className="px-6 py-3 text-lg font-bold rounded-full bg-violet-950 text-white cursor-pointer">
//             FlashCard
//           </button>
//         </div>
//         <Questions quiz={quiz} />
//       </div>
//     </div>
//   );
// };

// export default Playpage;

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Questions from "./Questions";
import question1 from "../assets/question1.png";
import { UserRound } from "lucide-react";

const Playpage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const quiz = location.state?.quiz || [];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center pt-20">
      <div className="relative z-10 space-y-4 w-full max-w-5xl px-4">
        <div className="relative flex justify-center">
          <img src={question1} alt="quiz" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white text-center">
          Quiz is Ready!
        </h1>
        <div className="pt-4 space-y-4 flex flex-col items-center justify-center">
          <button
            onClick={() => navigate("/Page1", { state: { quiz } })}
            className="px-6 py-3 text-lg font-bold rounded-full bg-violet-950 text-white cursor-pointer"
          >
            Play
          </button>
          <button className="px-11 py-3 text-lg font-bold rounded-full bg-pink-600 text-white flex cursor-pointer">
            Play With Friends <UserRound />+
          </button>
          <button className="px-6 py-3 text-lg font-bold rounded-full bg-violet-950 text-white cursor-pointer">
            FlashCard
          </button>
        </div>

        <div className="mt-10 w-full">
          <Questions quiz={quiz} />
        </div>
      </div>
    </div>
  );
};

export default Playpage;
