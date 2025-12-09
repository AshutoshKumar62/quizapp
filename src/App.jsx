import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Routes, Route } from "react-router-dom";
import StartQuiz from "./components/StartQuiz";
import CodeInput from "./components/CodeInput";
import Playpage from "./components/Playpage";
import "./App.css";
import Footer from "./components/Footer";
import Page1 from "./components/Page1";
import Questions from "./components/Questions";
import QuizResultsPage from "./components/QuizResultsPage";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/StartQuiz" element={<StartQuiz />} />
        <Route path="/CodeInput" element={<CodeInput />} />
        <Route path="/playpage" element={<Playpage />} />
        <Route path="/Page1" element={<Page1 />} />
        <Route path="/Questions" element={<Questions />} />
        <Route path="/QuizResultsPage" element={<QuizResultsPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
