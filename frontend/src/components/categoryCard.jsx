import React, { useState } from "react";

const CategoryCard = ({ categories = [], onCategoryClick }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const initialCategories = categories.slice(0, 4);
  const remainingCategories = categories.slice(4);

  const handleCategoryClick = (categoryId) => {
    console.log("Category clicked:", categoryId);
    onCategoryClick(categoryId);
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div className="flex w-full gap-3">
          {initialCategories.map((category, index) => (
            <div
              key={category.catId || index}  // fallback to index if no catId
              className="flex-shrink-0 bg-white rounded-lg shadow-md px-6 py-3 hover:shadow-lg transition-all flex-1 text-center cursor-pointer"
              onClick={() => handleCategoryClick(category.catId)}
            >
              <h3 className="font-medium text-gray-800">{category.name}</h3>
            </div>
          ))}
        </div>

        {remainingCategories.length > 0 && (
          <div className="relative ml-6">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-white rounded-lg shadow-md px-4 py-2 hover:shadow-lg transition-all flex items-center gap-1"
            >
              <span>More ({remainingCategories.length})</span>
              <span className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 py-2">
                {remainingCategories.map((category, index) => (
                  <div
                    key={category.catId || `more-${index}`} // fallback for missing keys
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
                    onClick={() => {
                      handleCategoryClick(category.catId);
                      setShowDropdown(false);
                    }}
                  >
                    {category.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryCard;
