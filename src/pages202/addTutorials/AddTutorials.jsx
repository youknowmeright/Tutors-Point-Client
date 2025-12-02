import React, { useState, useContext } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext.jsx";
import axios from "axios";

const AddTutorials = () => {
  const { user } = useContext(AuthContext); // logged-in user
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    image: "",
    language: "",
    price: "",
    description: "",
    review: 0, // default 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // POST request to your backend
      const res = await axios.post("https://server-pi-tan.vercel.app/tutorials", formData);
      setMessage("Tutorial added successfully!");
      setFormData({
        name: user?.displayName || "",
        email: user?.email || "",
        image: "",
        language: "",
        price: "",
        description: "",
        review: 0,
      });
    } catch (error) {
      console.error(error);
      setMessage("Error adding tutorial!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 bg-slate-900 rounded-lg shadow-xl">
      <h1 className="text-3xl text-blue-400 font-bold mb-6 text-center">Add Tutorial</h1>

      {message && <p className="text-center text-green-400 mb-4">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* User Name */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">User Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            disabled
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            disabled
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">Image URL</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            placeholder="Tutorial image URL"
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Language */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">Language</label>
          <input
            type="text"
            name="language"
            value={formData.language}
            onChange={handleChange}
            required
            placeholder="e.g., English, French"
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Price in USD"
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-blue-200 font-semibold mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Write a short description"
            className="w-full px-4 py-2 rounded bg-slate-800 text-blue-100"
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded"
          >
            {loading ? "Submitting..." : "Submit Tutorial"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTutorials;
