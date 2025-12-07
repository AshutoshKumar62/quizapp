// import React from "react";

// const Questions = ({ quiz }) => {
//   // एरर फिक्स:
//   // हम यह सुनिश्चित करते हैं कि हम 'quiz' ऑब्जेक्ट के अंदर नेस्टेड 'quiz' एरे को एक्सेस कर रहे हैं।
//   // यदि quiz मौजूद नहीं है, तो यह खाली एरे ([] ) पर डिफ़ॉल्ट हो जाएगा।
//   const questions = quiz?.quiz || [];

//   return (
//     <div className="bg-slate-950 text-white py-10 px-6 md:px-16">
//       <h2 className="text-3xl md:text-4xl font-bold mb-8">Quiz Questions</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {questions.map(
//           (
//             item,
//             index // ✅ अब हम questions (एरे) को मैप कर रहे हैं
//           ) => (
//             <div
//               key={index}
//               className="border border-white/30 rounded-xl py-4 px-6 text-sm hover:bg-white/10 transition cursor-pointer"
//             >
//               {/* item एक प्रश्न ऑब्जेक्ट है, जिसमें .question key होगी */}
//               {item.question}
//             </div>
//           )
//         )}
//       </div>
//     </div>
//   );
// };

// export default Questions;

import React from "react";

const Questions = ({ quiz }) => {
  const questions = quiz || [];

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


// import React from "react";
// const Questions = ({ quiz }) => {

//   return (
//     <div className="bg-slate-950 text-white py-10 px-6 md:px-16">
//       <h2 className="text-3xl md:text-4xl font-bold mb-8">Quiz Questions</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {quiz.map((item, index) => (
//           <div
//             key={index}
//             className="border border-white/30 rounded-xl py-4 px-6 text-sm hover:bg-white/10 transition cursor-pointer"
//           >
//             {item.question}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Questions;
