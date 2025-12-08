const Questions = ({ quiz }) => {
  const questions = Array.isArray(quiz) 
    ? quiz 
    : quiz?.questions 
    ? quiz.questions 
    : [];

  return (
    <div className="bg-slate-950 text-white py-10 px-6 md:px-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Quiz Questions</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {questions.map((item, index) => (
          <div
            key={index}
            className="border border-white/30 rounded-xl py-4 px-6 text-sm hover:bg-white/10 transition cursor-pointer"
          >
            {item.question}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Questions;
