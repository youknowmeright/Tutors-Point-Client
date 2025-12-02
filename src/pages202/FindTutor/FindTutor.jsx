import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext/AuthContext.jsx";

const FindTutor = () => {
  const { category } = useParams();
  const [tutors, setTutors] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const { bookedTutors, bookTutor } = useContext(AuthContext);

  const loadCategoryTutors = () => {
    axios
      .get(`https://server-pi-tan.vercel.app/tutors/${category}`)
      .then((res) => setTutors(res.data))
      .catch((err) => console.error(err));
  };

  const loadAllTutors = () => {
    axios
      .get("https://server-pi-tan.vercel.app/tutors")
      .then((res) => setTutors(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadCategoryTutors();
    setShowAll(false);
  }, [category]);

  const handleToggle = () => {
    if (showAll) loadCategoryTutors();
    else loadAllTutors();
    setShowAll(!showAll);
  };

  return (
    <div className="max-w-6xl mx-auto py-16">
      <h1 className="text-3xl font-bold mb-8 text-center capitalize text-blue-400">
        {showAll ? "All Tutors" : `${category} Tutors`}
      </h1>

      <div className="text-center mb-6">
        <button
          onClick={handleToggle}
          className="px-6 py-2 bg-blue-700 hover:bg-blue-600 text-white rounded"
        >
          {showAll ? "Hide Tutors" : "Show All Tutors"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-slate-900 shadow-xl rounded-lg overflow-hidden">
          <thead className="bg-blue-800 text-blue-100">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Language</th>
              <th className="py-3 px-4 text-left">Rating</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {tutors.map((tutor) => {
              const isBooked = bookedTutors.some(t => t._id === tutor._id);

              return (
                <tr
                  key={tutor._id}
                  className="border-b border-slate-700 hover:bg-slate-800 transition"
                >
                  <td className="py-3 px-4">
                    <img
                      src={tutor.image}
                      alt={tutor.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-600"
                    />
                  </td>
                  <td className="py-3 px-4 font-semibold text-blue-100">{tutor.name}</td>
                  <td className="py-3 px-4 text-blue-300">{tutor.language}</td>
                  <td className="py-3 px-4 text-blue-400">{tutor.rating} ⭐</td>
                  <td className="py-3 px-4 flex flex-row">
                    <Link
                      to={`/tutor/${tutor._id}`}
                      className="px-4 mr-5 py-1 bg-blue-700 hover:bg-blue-600 text-white text-sm rounded"
                    >
                      Show Details
                    </Link>

                    <button
                      onClick={() => bookTutor(tutor)}
                      disabled={isBooked}
                      className={`px-4 py-1 text-sm rounded text-white ${
                        isBooked ? "bg-gray-600 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-600"
                      }`}
                    >
                      {isBooked ? "Booked" : "Book"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FindTutor;
