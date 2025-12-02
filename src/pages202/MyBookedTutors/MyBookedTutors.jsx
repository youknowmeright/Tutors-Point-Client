import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext.jsx";

const MyBookedTutors = () => {
  const { bookedTutors } = useContext(AuthContext);

  if (!bookedTutors.length)
    return <p className="text-center mt-20 text-blue-400 text-xl">No tutors booked yet!</p>;

  return (
    <div className="max-w-6xl mx-auto py-16">
      <h1 className="text-3xl font-bold text-center text-blue-400 mb-8">My Booked Tutors</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-slate-900 shadow-xl rounded-lg overflow-hidden">
          <thead className="bg-blue-800 text-blue-100">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Language</th>
              <th className="py-3 px-4 text-left">Rating</th>
            </tr>
          </thead>
          <tbody>
            {bookedTutors.map(tutor => (
              <tr key={tutor._id} className="border-b border-slate-700 hover:bg-slate-800 transition">
                <td className="py-3 px-4">
                  <img src={tutor.image} alt={tutor.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-600"/>
                </td>
                <td className="py-3 px-4 font-semibold text-blue-100">{tutor.name}</td>
                <td className="py-3 px-4 text-blue-300">{tutor.language}</td>
                <td className="py-3 px-4 text-blue-400">{tutor.rating} ⭐</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBookedTutors;
