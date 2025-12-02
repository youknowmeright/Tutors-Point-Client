

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext.jsx";
import axios from "axios";

const MyTutorials = () => {
const { user } = useContext(AuthContext);
const [tutorials, setTutorials] = useState([]);
const [loading, setLoading] = useState(true);
const [editTutorial, setEditTutorial] = useState(null);
const [formData, setFormData] = useState({ image: "", language: "", price: "", description: "" });

const fetchTutorials = async () => {
try {
const res = await axios.get(`https://server-pi-tan.vercel.app/tutorials?email=${user.email}`);
setTutorials(res.data);
} catch (err) {
console.error("Error fetching tutorials:", err);
} finally {
setLoading(false);
}
};

useEffect(() => { if (user?.email) fetchTutorials(); }, [user]);

const handleDelete = async (id) => {
if (!window.confirm("Are you sure you want to delete this tutorial?")) return;
try {
await axios.delete(`https://server-pi-tan.vercel.app/tutorials/${id}`);
setTutorials(tutorials.filter((tut) => tut._id !== id));
} catch (err) {
console.error("Delete failed:", err);
alert("Failed to delete tutorial.");
}
};

const handleEdit = (tutorial) => {
setEditTutorial(tutorial);
setFormData({ image: tutorial.image, language: tutorial.language, price: tutorial.price, description: tutorial.description });
};

const handleChange = (e) => {
const { name, value } = e.target;
setFormData((prev) => ({ ...prev, [name]: value }));
};

const handleUpdate = async () => {
try {
await axios.put(`https://server-pi-tan.vercel.app/tutorials/${editTutorial._id}`, formData);
alert("Tutorial updated successfully!");
setEditTutorial(null);
fetchTutorials();
} catch (err) {
console.error("Update failed:", err);
alert("Failed to update tutorial.");
}
};

if (loading) return <p className="text-center mt-20 text-blue-400">Loading...</p>;
if (!tutorials.length) return <p className="text-center mt-20 text-blue-400">No tutorials added yet!</p>;

return ( <div className="max-w-6xl mx-auto py-16"> <h1 className="text-3xl font-bold text-center text-blue-400 mb-8">My Tutorials</h1>

```
  <div className="overflow-x-auto">  
    <table className="min-w-full bg-slate-900 shadow-xl rounded-lg overflow-hidden">  
      <thead className="bg-blue-800 text-blue-100">  
        <tr>  
          <th className="py-3 px-4 text-left">Image</th>  
          <th className="py-3 px-4 text-left">Language</th>  
          <th className="py-3 px-4 text-left">Price</th>  
          <th className="py-3 px-4 text-left">Description</th>  
          <th className="py-3 px-4 text-left">Review</th>  
          <th className="py-3 px-4 text-left">Actions</th>  
        </tr>  
      </thead>  
      <tbody>  
        {tutorials.map((tut) => (  
          <tr key={tut._id} className="border-b border-slate-700 hover:bg-slate-800 transition">  
            <td className="py-3 px-4">  
              <img src={tut.image} alt={tut.language} className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-600" />  
            </td>  
            <td className="py-3 px-4 text-blue-300">{tut.language}</td>  
            <td className="py-3 px-4 text-blue-300">${tut.price}</td>  
            <td className="py-3 px-4 text-blue-100">{tut.description}</td>  
            <td className="py-3 px-4 text-blue-400">{tut.review}</td>  
            <td className="py-3 px-4 flex gap-2">  
              <button onClick={() => handleDelete(tut._id)} className="px-4 py-1 bg-red-600 hover:bg-red-500 text-white rounded transition">Delete</button>  
              <button onClick={() => handleEdit(tut)} className="px-4 py-1 bg-green-600 hover:bg-green-500 text-white rounded transition">Update</button>  
            </td>  
          </tr>  
        ))}  
      </tbody>  
    </table>  
  </div>  

  {/* Fixed Modal */}  
  {editTutorial && (  
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">  
      <div className="bg-slate-900 rounded-xl w-96 p-6 shadow-2xl transition-transform transform scale-100">  
        <h2 className="text-2xl font-bold text-blue-400 mb-4 border-b border-blue-600 pb-2">Update Tutorial</h2>  
        <input type="text" name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} className="w-full mb-3 p-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />  
        <input type="text" name="language" placeholder="Language" value={formData.language} onChange={handleChange} className="w-full mb-3 p-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />  
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} className="w-full mb-3 p-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />  
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} className="w-full mb-3 p-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>  
        <div className="flex justify-end gap-3 mt-3">  
          <button onClick={() => setEditTutorial(null)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition">Cancel</button>  
          <button onClick={handleUpdate} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition">Update</button>  
        </div>  
      </div>  
    </div>  
  )}  
</div>  


);
};

export default MyTutorials;

