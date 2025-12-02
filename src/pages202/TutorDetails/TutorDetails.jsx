import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext/AuthContext.jsx";

const TutorDetails = () => {
  const { id } = useParams();
  const { bookedTutors, bookTutor } = useContext(AuthContext);

  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://server-pi-tan.vercel.app/tutor/${id}`)
      .then((res) => {
        setTutor(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const isBooked = bookedTutors.some(t => t._id === id);

  const handleBooking = () => bookTutor(tutor);

  if (loading) return <p className="text-center mt-20 text-blue-400 text-xl">Loading...</p>;
  if (!tutor) return <p className="text-center mt-20 text-red-500 text-xl">Tutor not found!</p>;

  return (
    <div className="w-full min-h-screen bg-slate-900 py-20 px-6">
      <div className="max-w-6xl mx-auto bg-slate-800 rounded-xl shadow-2xl overflow-hidden">
        <div className="md:flex md:flex-row flex-col items-center">
          <div className="md:w-1/3 w-full bg-blue-700 flex justify-center items-center p-6">
            <img
              src={tutor.image}
              alt={tutor.name}
              className="w-60 h-60 rounded-full object-cover ring-4 ring-blue-400 shadow-lg"
            />
          </div>

          <div className="md:w-2/3 w-full p-8 text-blue-100">
            <h1 className="text-5xl font-bold mb-4">{tutor.name}</h1>
            <p className="text-xl mb-2"><span className="font-semibold text-blue-300">Language:</span> {tutor.language}</p>
            <p className="text-xl mb-2"><span className="font-semibold text-blue-300">Rating:</span> {tutor.rating} ⭐</p>
            <p className="text-lg mb-6"><span className="font-semibold text-blue-300">Description:</span> {tutor.description || "No description available."}</p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleBooking}
                disabled={isBooked}
                className={`px-8 py-3 text-lg rounded font-semibold transition-all ${
                  isBooked ? "bg-gray-600 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                {isBooked ? "Booked" : "Book Tutor"}
              </button>

              <button
                onClick={() => window.history.back()}
                className="px-8 py-3 text-lg rounded font-semibold bg-blue-300 text-slate-900 hover:bg-blue-200"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorDetails;
