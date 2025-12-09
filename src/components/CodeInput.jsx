import React, { useState } from "react";
import { ChevronDown, BookOpen, ImagePlus } from "lucide-react";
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
    "w-full p-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-white/50 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400";

  return (
    <div className="relative w-full">
      {isSelect ? (
        <>
          <select
            value={value}
            onChange={onChange}
            className={`${baseClasses} appearance-none pr-10 cursor-pointer`}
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
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-cyan-400" />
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

const SmartInput = ({
  topic,
  setTopic,
  imagePreview,
  setImagePreview,
  setImageFile,
}) => {
  const handleImage = async (file) => {
    if (!file) return;

    const resized = await resizeImage(file);
    setImageFile(resized.split(",")[1]); 
    setImagePreview(resized);
  };

  const resizeImage = (file, maxWidth = 512, maxHeight = 512) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          },
          "image/jpeg",
          0.7
        );
      };
    });
  };

  return (
    <div className="relative border border-white/10 bg-white/5 p-3 rounded-xl text-white">
      <input
        type="text"
        placeholder="Enter topic or upload image"
        className="w-full bg-transparent outline-none text-white placeholder-white/40"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      {imagePreview ? (
        <div className="mt-3 flex justify-center">
          <img
            src={imagePreview}
            alt="preview"
            className="h-32 w-32 object-cover rounded-xl border border-white/20"
          />
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center mt-3 p-6 border border-dashed border-white/20 rounded-xl cursor-pointer">
          <ImagePlus className="text-cyan-400 h-7 w-7" />
          <span className="text-white/60 text-sm mt-2">
            Click to upload image
          </span>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImage(e.target.files[0])}
          />
        </label>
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

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [loading, setLoading] = useState(false);

  const categoryOptions = [
    { label: "Category", value: "" },
    { label: "Computer Science", value: "Computer Science" },
    { label: "Science", value: "science" },
    { label: "History", value: "history" },
    { label: "Math", value: "math" },
  ];

  const languageOptions = [
    { label: "Language", value: "" },
    { label: "English", value: "english" },
    { label: "Hindi", value: "hindi" },
  ];

  const difficultyOptions = [
    { label: "Difficulty", value: "" },
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ];

  const countOptions = [
    { label: "No of Questions", value: "" },
    { label: "5", value: "5" },
    { label: "10", value: "10" },
    { label: "20", value: "20" },
  ];
  const generateQuiz = async () => {
    if (loading) return;
    setLoading(true);

    if (!category || !language || !difficulty || !count) {
      toast.warn("Please fill all fields");
      setLoading(false);
      return;
    }

    if (!topic && !imageFile) {
      toast.warn("Enter topic or upload image!");
      setLoading(false);
      return;
    }

    try {
      const prompt = `
Generate a ${count}-question quiz.
Topic: ${topic ? topic : "Extract from image"}
Category: ${category}
Language: ${language}
Difficulty: ${difficulty}

Return JSON only.
`;

      const response = await fetch("https://quizard-embj.onrender.com/api/generate-quiz"
, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, image: imageFile }),
      });

      const data = await response.json();

      const clean = data.output.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      navigate("/Playpage", { state: { quiz: parsed.quiz } });
    } catch (err) {
      toast.error("Error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="w-full min-h-screen bg-slate-900 text-white pt-40 px-4">
      <div className="max-w-4xl mx-auto bg-slate-800 p-8 rounded-2xl shadow-xl">
        <SmartInput
          topic={topic}
          setTopic={setTopic}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          setImageFile={setImageFile}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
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
            options={countOptions}
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </div>
        <button
          onClick={generateQuiz}
          className={`mt-6 w-full py-3 rounded-xl font-semibold ${
            loading ? "bg-gray-500" : "bg-cyan-500 hover:bg-cyan-400"
          }`}
        >
          <BookOpen className="h-5 w-5 inline mr-2" />
          {loading ? "Generating..." : "Generate Quiz"}
        </button>
      </div>
    </div>
  );
};

export default CodeInput;




