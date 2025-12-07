import React from "react";

const categories = [
  "Fun",
  "Entertainment",
  "Sports",
  "Music",
  "Science",
  "Mathematics",
  "History",
  "Geography",
  "Business",
  "Finance",
  "Information Technology",
  "Artificial Intelligence",
  "Biology",
  "Chemistry",
  "Physics",
  "Political Science",
  "Social Studies",
  "Lifestyle",
  "Languages",
  "Opinion",
  "Dance",
  "Art and Literature",
  "General Awareness",
  "Food Nutrition And...",
  "Data Science",
  "Medical Diagnostics",
  "Multi Skill Foundation",
  "Yoga",
  "Beauty And Wellness",
  "Food Production",
  "Security",
  "Database",
  "Communication",
  "Electrical Machines",
  "Health Care Services",
  "Marketing & Sales",
  "Cost Accounting",
  "Mass Media Studies",
  "Childhood Care and...",
  "Geospatial Technology",
  "Taxation",
  "Mechanical Engineering",
  "Web Applications",
  "Design",
  "Electrical and Electronics...",
  "Banking & Insurance",
  "Business Operation &...",
  "Agriculture",
  "Travel Agency And...",
  "Library System And...",
  "Retail Operations",
  "Automobile Engineering",
  "Office Procedures &...",
  "Computer",
  "Shorthand English",
  "Cultures and Traditions",
  "Law",
  "Science and Technology",
];

const CategoryGrid = () => {
  const buttonGradient =
    "bg-gradient-to-r from-purple-700 to-indigo-800 hover:from-purple-800 hover:to-indigo-900";
  return (
    <div className="min-h-screen bg-white p-6 md:p-12">
      <h1 className="text-3xl font-bold text-black mb-8">
        Explore By Category
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`
              ${buttonGradient} 
              text-white text-base font-semibold 
              p-4 rounded-xl shadow-lg 
              transition duration-300 ease-in-out transform hover:scale-[1.02]
              h-16 flex items-center justify-center text-center whitespace-normal
            `}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
