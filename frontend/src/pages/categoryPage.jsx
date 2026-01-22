import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // For modal state
  const [newCategoryName, setNewCategoryName] = useState(""); // For new category name
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:8080/categories");
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (catID) => {
    try {
      await axios.delete(`http://localhost:8080/categories/${catID}`);
      setCategories((prev) => prev.filter((cat) => cat.catID !== catID));
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      alert("Please provide a category name!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/categories", {
        name: newCategoryName,
      });
      setCategories((prev) => [...prev, response.data]);
      setNewCategoryName(""); // Clear input after adding
      setIsModalOpen(false); // Close modal
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setNewCategoryName(""); // Reset input field
  };

  if (loading) {
    return <div className="text-center py-10 text-lg">Loading...</div>;
  }

  return (
    
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className=" justify-between items-center">
        <Navbar />
        <h1 className="text-3xl font-bold">Categories</h1>
        {userRole === "admin" && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            + Add Category
          </button>
        )}
      </div>

      <ul className="space-y-4">
        {categories.map((category) => (
          <li
            key={category.catID}
            className="flex justify-between items-center p-4 bg-white shadow rounded border"
          >
            <span className="text-lg">{category.name}</span>
            {userRole === "admin" && (
              <button
                onClick={() => handleDelete(category.catID)}
                className="text-red-600 hover:text-red-800"
              >
                Delete
              </button>
            )}
          </li>
        ))}
      </ul>

      {/* Modal for adding category */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-700 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-2xl font-semibold mb-4">Add New Category</h2>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Enter category name"
              className="w-full p-2 border border-gray-300 rounded mb-4"
            />
            <div className="flex justify-between">
              <button
                onClick={handleAddCategory}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add
              </button>
              <button
                onClick={handleModalClose}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
