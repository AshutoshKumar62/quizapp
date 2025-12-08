/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Page1 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const fullQuizObject = location.state?.quiz || {};
  const quiz = fullQuizObject.questions || [];
  const quizTitle = fullQuizObject.title || "Your Quiz";

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [time, setTime] = useState(60);
  const [score, setScore] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const question = quiz[current];
  useEffect(() => {
    if (time === 0 && !autoAdvance) {
      setAutoAdvance(true);
      setTimeout(() => next(), 1000);
      return;
    }
    if (quiz.length === 0 || current >= quiz.length) return;
    const timer = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, autoAdvance, quiz.length, current]);
  useEffect(() => {
    setSelected(null);
    setIsCorrect(null);
    setTime(60);
    setAutoAdvance(false);
  }, [current]);

  const handleSelect = (option) => {
    if (selected !== null) return;

    setSelected(option);
    const correct = question.answer.trim().toLowerCase();
    const chosen = option.trim().toLowerCase();
    const correctAnswer = chosen === correct;
    setIsCorrect(correctAnswer);

    if (correctAnswer) {
      setScore((prev) => prev + 1);
      setTimeout(() => next(), 1000);
    } else {
      setIncorrect((prev) => prev + 1);
      setTimeout(() => next(), 2000);
    }
  };

  const next = () => {
    if (current < quiz.length - 1) {
      setCurrent((prev) => prev + 1);
    }
    else {
      const totalAttempted = score + incorrect;
      const finalUnattempted = quiz.length - totalAttempted;

      navigate("/QuizResultsPage", {
        state: {
          results: {
            quizTitle: quizTitle,
            totalQuestions: quiz.length,
            finalScore: score,
            incorrect: incorrect,
            unattempted: finalUnattempted,
            timeSpentInSeconds: quiz.length * 60 - time,
          },
        },
      });
    }
  };

  const optionColor = (option) => {
    if (!selected) return "bg-white text-black";
    const correct = question.answer.trim().toLowerCase();
    if (correct === option.trim().toLowerCase())
      return "bg-green-600 text-white";
    if (option === selected) return "bg-red-600 text-white";
    return "bg-white text-black";
  };
  if (quiz.length === 0 || !question)
    return (
      <div className="bg-[#0d2a32] text-white min-h-screen flex items-center justify-center">
        <p className="text-xl">
          No quiz data available. Please generate a quiz first.
        </p>
      </div>
    );
  return (
    <div className="bg-[#0d2a32] text-white min-h-screen py-10 px-6 md:px-16">
      <h2 className="text-4xl font-bold mb-8">{quizTitle}</h2>
      <div className="max-w-3xl mx-auto bg-[#0b1f24] p-8 rounded-2xl shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <p className="text-lg font-semibold">
            Question {current + 1} of {quiz.length}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-lg">
              Score: {score}/{quiz.length}
            </p>
            <div className="h-12 w-12 rounded-full border-4 border-pink-500 flex justify-center items-center text-lg font-bold">
              {time}
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-6">{question?.question}</h3>
        {question?.image && (
          <img
            src={question.image}
            alt="Question"
            className="w-full max-w-md mx-auto mb-6 rounded-xl"
          />
        )}

        <div className="space-y-4">
          {question?.options?.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              disabled={selected !== null || autoAdvance}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 font-medium ${optionColor(
                opt
              )} ${
                selected || autoAdvance
                  ? "cursor-not-allowed"
                  : "hover:bg-gray-200"
              }`}
            >
              <span className="font-bold mr-2">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          ))}
        </div>

        {selected && (
          <p
            className={`mt-4 text-lg font-semibold ${
              isCorrect ? "text-green-400" : "text-red-400"
            }`}
          >
            {isCorrect
              ? "Correct! 🎉"
              : `Incorrect. The correct answer is: ${question.answer} ❌`}
          </p>
        )}

        {time === 0 && !selected && (
          <p className="mt-4 text-lg font-semibold text-yellow-400">
            Time's up! Moving to next question... ⏳
          </p>
        )}
        {!autoAdvance && (
          <button
            onClick={next}
            disabled={selected === null && time > 0}
            className={`mt-8 w-full py-3 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 ${
              selected || time === 0
                ? "bg-blue-500 hover:bg-blue-400 cursor-pointer"
                : "bg-gray-600 cursor-not-allowed"
            }`}
          >
            {current < quiz.length - 1 ? "Next Question →" : "Finish Quiz ✅"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Page1;

