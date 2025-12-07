// import React, { useState } from "react";
// import { ChevronDown, BookOpen } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// const InputField = ({
//   placeholder,
//   type = "text",
//   options,
//   value,
//   onChange,
// }) => {
//   const isSelect = type === "select" && options;
//   const baseClasses =
//     "w-full p-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/50 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition duration-200 shadow-xl";

//   return (
//     <div className="relative w-full">
//       {isSelect ? (
//         <>
//           <select
//             value={value}
//             onChange={onChange}
//             className={`${baseClasses} appearance-none cursor-pointer pr-10`}
//           >
//             {options.map((option) => (
//               <option
//                 key={option.value}
//                 value={option.value}
//                 className="bg-slate-800 text-white"
//               >
//                 {option.label}
//               </option>
//             ))}
//           </select>
//           <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
//         </>
//       ) : (
//         <input
//           type={type}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           className={baseClasses}
//         />
//       )}
//     </div>
//   );
// };

// const CodeInput = () => {
//   const navigate = useNavigate();
//   const [topic, setTopic] = useState("");
//   const [category, setCategory] = useState("");
//   const [language, setLanguage] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [count, setCount] = useState("");
//   const [imageType, setImageType] = useState("");
//   const [loading, setLoading] = useState(false);

//   const categoryOptions = [
//     { label: "Category", value: "" },
//     { label: "Science", value: "science" },
//     { label: "History", value: "history" },
//     { label: "Literature", value: "literature" },
//     { label: "Computer Science", value: "Computer science" },
//     { label: "Math", value: "math" },
//   ];

//   const languageOptions = [
//     { label: "Language", value: "" },
//     { label: "English", value: "english" },
//     { label: "Hindi", value: "hindi" },
//     { label: "Spanish", value: "spanish" },
//     { label: "French", value: "french" },
//   ];

//   const difficultyOptions = [
//     { label: "Difficulty-Level", value: "" },
//     { label: "Easy", value: "easy" },
//     { label: "Medium", value: "medium" },
//     { label: "Hard", value: "hard" },
//   ];

//   const questionCountOptions = [
//     { label: "No of Question", value: "" },
//     { label: "5", value: "5" },
//     { label: "10", value: "10" },
//     { label: "20", value: "20" },
//   ];

//   const imageOption = [
//     { label: "Image-Option", value: "" },
//     { label: "With Image", value: "with_image" },
//     { label: "No Image", value: "no_image" },
//   ];

//   const generateQuiz = async () => {
//     if (loading) return;
//     setLoading(true);

//     try {
//       if (
//         !topic ||
//         !category ||
//         !language ||
//         !difficulty ||
//         !count ||
//         !imageType
//       ) {
//         toast.warn("Please fill out all quiz parameters.");
//         setLoading(false);
//         return;
//       }

//       const prompt = `Generate a ${count}-question quiz in ${language} about the topic: ${topic}. Category: ${category}. Difficulty: ${difficulty}. Provide the response as a single, valid JSON object following this strict structure: { "quiz": [ /* questions array */ ] }. Ensure all strings are correctly escaped for JSON, meaning all internal double quotes must be escaped as \\" and there must be no raw newline characters inside any string value. DO NOT include any explanatory text outside of the JSON object.`;

//       const response = await fetch(
//         "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyCpNmtqlph8VFgiJlakislNofHCTVGgyZ4",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text: prompt }] }],
//             generationConfig: {
//               maxOutputTokens: 4096,
//               temperature: 0.7,
//               candidateCount: 1,
//             },
//           }),
//         }
//       );

//       if (!response.ok) {
//         const errorBody = await response.json();
//         throw new Error(
//           `API Error: ${response.status} - ${
//             errorBody.error?.message || "Unknown API Error"
//           }`
//         );
//       }

//       const data = await response.json();
//       const quizText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
//       if (!quizText) throw new Error("Empty quiz response from API.");

//       let cleanQuizText = quizText.trim();
//       cleanQuizText = cleanQuizText.replace(/^```(?:json)?\s*/, "");
//       cleanQuizText = cleanQuizText.replace(/```$/, "");
//       cleanQuizText = cleanQuizText.trim();
//       const validJsonMatch = cleanQuizText.match(/(\{|\[)(.|\s)*/s);
//       if (!validJsonMatch) throw new Error("Invalid JSON structure from API.");
//       cleanQuizText = validJsonMatch[0];

//       const parsedQuizObject = JSON.parse(cleanQuizText);
//       const questionsArray = parsedQuizObject.quiz || parsedQuizObject;
//       if (!Array.isArray(questionsArray) || questionsArray.length === 0) {
//         throw new Error("Quiz data is empty or not an array.");
//       }

//       navigate("/Playpage", { state: { quiz: questionsArray } });
//     } catch (error) {
//       console.error("Quiz Error:", error);
//       toast.error(`Quiz generation failed: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full pt-40 min-h-screen bg-slate-900 text-white flex flex-col items-center px-4 py-10">
//       <main className="w-full max-w-4xl">
//         <div className="bg-slate-800/80 p-6 sm:p-10 rounded-2xl shadow-2xl">
//           <div className="mb-6">
//             <InputField
//               placeholder="Enter a topic"
//               value={topic}
//               onChange={(e) => setTopic(e.target.value)}
//             />
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <InputField
//               type="select"
//               options={categoryOptions}
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//             />
//             <InputField
//               type="select"
//               options={languageOptions}
//               value={language}
//               onChange={(e) => setLanguage(e.target.value)}
//             />
//             <InputField
//               type="select"
//               options={difficultyOptions}
//               value={difficulty}
//               onChange={(e) => setDifficulty(e.target.value)}
//             />
//             <InputField
//               type="select"
//               options={questionCountOptions}
//               value={count}
//               onChange={(e) => setCount(e.target.value)}
//             />
//             <InputField
//               type="select"
//               options={imageOption}
//               value={imageType}
//               onChange={(e) => setImageType(e.target.value)}
//             />
//           </div>

//           <button
//             onClick={generateQuiz}
//             disabled={loading}
//             className={`mt-8 w-full py-3 px-6 rounded-xl text-lg font-semibold shadow-lg cursor-pointer ${
//               loading
//                 ? "bg-gray-500 cursor-not-allowed"
//                 : "bg-cyan-500 hover:bg-cyan-400"
//             }`}
//           >
//             <BookOpen className="inline h-5 w-5 mr-2 mb-1" />
//             {loading ? "Generating..." : "Generate Quiz"}
//           </button>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default CodeInput;

import React, { useState } from "react";
import { ChevronDown, BookOpen, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const InputField = ({
  placeholder,
  type = "text",
  options,
  value,
  onChange,
}) => {
  const isSelect = type === "select" && options;
  const baseClasses =
    "w-full p-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/50 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition duration-200 shadow-xl";

  return (
    <div className="relative w-full">
      {isSelect ? (
        <>
          <select
            value={value}
            onChange={onChange}
            className={`${baseClasses} appearance-none cursor-pointer pr-10`}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-slate-800 text-white"
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
        </>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
    </div>
  );
};

const CodeInput = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [count, setCount] = useState("");
  const [imageType, setImageType] = useState("");
  const [loading, setLoading] = useState(false);

  const categoryOptions = [
    { label: "Category", value: "" },
    { label: "Science", value: "science" },
    { label: "History", value: "history" },
    { label: "Literature", value: "literature" },
    { label: "Computer Science", value: "Computer science" },
    { label: "Math", value: "math" },
  ];

  const languageOptions = [
    { label: "Language", value: "" },
    { label: "English", value: "english" },
    { label: "Hindi", value: "hindi" },
    { label: "Spanish", value: "spanish" },
    { label: "French", value: "french" },
  ];

  const difficultyOptions = [
    { label: "Difficulty-Level", value: "" },
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ];

  const questionCountOptions = [
    { label: "No of Question", value: "" },
    { label: "5", value: "5" },
    { label: "10", value: "10" },
    { label: "20", value: "20" },
  ];

  const imageOption = [
    { label: "Image-Option", value: "" },
    { label: "With Image", value: "with_image" },
    { label: "No Image", value: "no_image" },
  ];

  const generateQuiz = async () => {
    if (loading) return;
    setLoading(true);

    try {
      if (
        !topic ||
        !category ||
        !language ||
        !difficulty ||
        !count ||
        !imageType
      ) {
        toast.warn("Please fill out all quiz parameters.");
        setLoading(false);
        return;
      }

      const prompt = `Generate a ${count}-question quiz in ${language} about the topic: ${topic}. Category: ${category}. Difficulty: ${difficulty}. Provide the response as a single, valid JSON object following this strict structure: { "quiz": [ /* questions array */ ] }. Ensure all strings are correctly escaped for JSON, meaning all internal double quotes must be escaped as \\" and there must be no raw newline characters inside any string value. DO NOT include any explanatory text outside of the JSON object.`;

      const API_URL = import.meta.env.VITE_GEMINI_API_URL;
      const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      console.log("API_URL =", API_URL);
      console.log("API_KEY =", API_KEY);


      const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            maxOutputTokens: 4096,
            temperature: 0.7,
          },
        }),
      });
      // const response = await fetch(
      //   "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyASqKk37RRBdB6xM5mothogPBuUsZKsgUk",
      //   {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify({
      //       contents: [{ role: "user", parts: [{ text: prompt }] }],
      //       generationConfig: {
      //         maxOutputTokens: 4096,
      //         temperature: 0.7,
      //         candidateCount: 1,
      //       },
      //     }),
      //   }
      // );

      if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(
          `API Error: ${response.status} - ${errorBody.error?.message || "Unknown API Error"
          }`
        );
      }

      const data = await response.json();
      const quizText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!quizText) throw new Error("Empty quiz response from API.");

      let cleanQuizText = quizText.trim();
      cleanQuizText = cleanQuizText.replace(/^```(?:json)?\s*/, "");
      cleanQuizText = cleanQuizText.replace(/```$/, "");
      cleanQuizText = cleanQuizText.trim();
      const validJsonMatch = cleanQuizText.match(/(\{|\[)(.|\s)*/s);
      if (!validJsonMatch) throw new Error("Invalid JSON structure from API.");
      cleanQuizText = validJsonMatch[0];

      const parsedQuizObject = JSON.parse(cleanQuizText);
      const questionsArray = parsedQuizObject.quiz || parsedQuizObject;
      if (!Array.isArray(questionsArray) || questionsArray.length === 0) {
        throw new Error("Quiz data is empty or not an array.");
      }

      navigate("/Playpage", { state: { quiz: questionsArray } });
    } catch (error) {
      console.error("Quiz Error:", error);
      toast.error(`Quiz generation failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full pt-40 min-h-screen bg-slate-900 text-white flex flex-col items-center px-4 py-10">
      <main className="w-full max-w-4xl">
        <div className="bg-slate-800/80 p-6 sm:p-10 rounded-2xl shadow-2xl">
          <div className="mb-6">
            <InputField
              placeholder="Enter a topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              type="select"
              options={categoryOptions}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <InputField
              type="select"
              options={languageOptions}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            />
            <InputField
              type="select"
              options={difficultyOptions}
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            />
            <InputField
              type="select"
              options={questionCountOptions}
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
            <InputField
              type="select"
              options={imageOption}
              value={imageType}
              onChange={(e) => setImageType(e.target.value)}
            />
          </div>

          <button
            onClick={generateQuiz}
            disabled={loading}
            className={`mt-8 w-full py-3 px-6 rounded-xl text-lg font-semibold shadow-lg cursor-pointer ${loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-cyan-500 hover:bg-cyan-400"
              }`}
          >
            <BookOpen className="inline h-5 w-5 mr-2 mb-1" />
            {loading ? "Generating..." : "Generate Quiz"}
          </button>
        </div>
      </main>
    </div>
  );
};

export default CodeInput;
