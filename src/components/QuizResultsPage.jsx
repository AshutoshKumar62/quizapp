  import React from "react";
  import { useLocation, useNavigate } from "react-router-dom";
  import { Share2, FileText, TrendingUp, ArrowLeft } from "lucide-react";

  const InfoCard = ({ title, value, colorClass }) => (
    <div
      className={`p-4 rounded-xl shadow-lg bg-white bg-opacity-10 backdrop-blur-sm border-l-4 ${colorClass}`}
    >
      <p className="text-sm font-light opacity-80">{title}</p>
      <h3 className="text-3xl font-bold mt-1">{value}</h3>
    </div>
  );
  const QuizResultsPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {
      quizTitle = "Quiz Results",
      totalQuestions = 10,
      finalScore = 0,
      timeSpentInSeconds = 0,
      unattempted = 0,
      incorrect = totalQuestions - finalScore - unattempted,
      liveRank = 1, 
    } = location.state?.results || {};
    const correct = finalScore;
    const accuracy =
      totalQuestions > 0 ? ((correct / totalQuestions) * 100).toFixed(0) : 0;
    const timePerQuestion =
      totalQuestions > 0 ? (timeSpentInSeconds / totalQuestions).toFixed(1) : 0;
    const timeSpentDisplay = `${timeSpentInSeconds} sec`;
    const timePerQuesDisplay = `${timePerQuestion} sec`;

    const handleReviewQuestions = () => {
      alert("Navigating to Question Review...");
    };

    const handleShareScore = () => {
      alert("Share functionality triggered!");
    };

    return (
      <div
        className="bg-[#103440] min-h-screen text-black flex flex-col items-center p-6"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1a4d62 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="w-full max-w-4xl mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-lg font-semibold text-white/90 hover:text-white transition mb-6"
          >
            <ArrowLeft size={24} className="mr-2" />
            {quizTitle}
          </button>
        </div>
        <div className="w-full max-w-4xl grid grid-cols-2 gap-4 md:gap-6">
          <InfoCard
            title="Colin Earned"
            value={0}
            colorClass="border-yellow-400"
          />
          <InfoCard
            title="Your Score"
            value={correct}
            colorClass="border-green-400"
          />
          <InfoCard
            title="Correct"
            value={correct}
            colorClass="border-green-400"
          />
          <InfoCard
            title="Incorrect"
            value={incorrect}
            colorClass="border-red-500"
          />
          <InfoCard
            title="Accuracy"
            value={`${accuracy}%`}
            colorClass="border-yellow-400"
          />
          <InfoCard
            title="Time Spent"
            value={timeSpentDisplay}
            colorClass="border-purple-400"
          />
          <InfoCard
            title="Unattempted"
            value={unattempted}
            colorClass="border-gray-400"
          />
          <InfoCard
            title="Time/Ques"
            value={timePerQuesDisplay}
            colorClass="border-purple-400"
          />
          <div className="col-span-2">
            <InfoCard
              title="Live Rank"
              value={liveRank}
              colorClass="border-pink-500"
            />
          </div>
        </div>
        <div className="w-full max-w-4xl mt-10 space-y-4">
          <button
            onClick={handleShareScore}
            className="w-full flex items-center justify-center p-4 rounded-xl font-semibold text-lg bg-purple-600 hover:bg-purple-700 transition shadow-xl"
          >
            Share Score
            <Share2 size={20} className="ml-3" />
          </button>
          <button
            onClick={handleReviewQuestions}
            className="w-full pl-95 flex items-center justify-between p-4 rounded-xl font-semibold text-lg bg-purple-700 hover:bg-purple-800 transition shadow-xl"
          >
            Review Questions
            <FileText className="mr-80" />
          </button>
          <button className="w-full flex items-center justify-center p-4 rounded-xl font-semibold text-lg bg-purple-800 hover:bg-purple-900 transition shadow-xl">
            Leaderboard
            <TrendingUp size={20} className="ml-3" />
          </button>
        </div>
      </div>
    );
  };

  export default QuizResultsPage;
      