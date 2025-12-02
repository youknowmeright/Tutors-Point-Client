import React from 'react';
import { Link } from 'react-router';
import CountUp from 'react-countup';
import { FaArrowRight } from 'react-icons/fa';

const stats = {
tutors: 120,
reviews: 450,
languages: 15,
users: 3000
};

const languages = [
{ name: "English", id: 1 },
{ name: "Spanish", id: 2 },
{ name: "French", id: 3 },
{ name: "German", id: 4 },
{ name: "Italian", id: 5 },
{ name: "Chinese", id: 6 },
{ name: "Portuguese", id: 7 },
{ name: "Japanese", id: 8 },
{ name: "Arabic", id: 9 },
];

const Banner = () => {
return (
<>
{/* Carousel */} <div className="carousel w-full h-96 bg-blue-900">
{/* Slide 1 */} <div id="slide1" className="carousel-item relative w-full flex items-center justify-center"> <div className="text-center text-white"> <h1 className="text-5xl font-bold mb-4">Learn Any Language</h1> <p className="text-xl mb-6">Connect with expert tutors from around the world</p> <Link to="/find-tutors" className="btn btn-lg btn-blue-400">Find Your Tutor</Link> </div> <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between w-full px-5"> <a href="#slide3" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❮</a> <a href="#slide2" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❯</a> </div> </div>

```
    {/* Slide 2 */}
    <div id="slide2" className="carousel-item relative w-full flex items-center justify-center bg-blue-950">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Expert Tutors</h1>
        <p className="text-xl mb-6">Learn from experienced professionals</p>
        <Link to="/find-tutors" className="btn btn-lg btn-blue-400">Explore Tutors</Link>
      </div>
      <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between w-full px-5">
        <a href="#slide1" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❮</a>
        <a href="#slide3" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❯</a>
      </div>
    </div>

    {/* Slide 3 */}
    <div id="slide3" className="carousel-item relative w-full flex items-center justify-center bg-blue-800">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Flexible Learning</h1>
        <p className="text-xl mb-6">Study at your own pace, anytime, anywhere</p>
        <Link to="/register" className="btn btn-lg btn-blue-400">Get Started</Link>
      </div>
      <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between w-full px-5">
        <a href="#slide2" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❮</a>
        <a href="#slide1" className="btn btn-circle text-white bg-blue-600 hover:bg-blue-500">❯</a>
      </div>
    </div>
  </div>

  {/* Stats Section */}
  <div className="bg-gray-800 py-12">
    <div className="max-w-6xl mx-auto flex justify-around items-center flex-wrap gap-6">
      {Object.entries(stats).map(([key, value]) => (
        <div
          key={key}
          className="p-6 bg-blue-500 text-white rounded-lg shadow-lg transform transition duration-500 hover:scale-105 hover:bg-blue-400 w-40"
        >
          <h2 className="text-3xl font-bold">
            <CountUp start={0} end={value} duration={2} />
          </h2>
          <p className="mt-2 capitalize">{key}</p>
        </div>
      ))}
    </div>
  </div>

  {/* Language Categories */}
  <div className="py-16 bg-blue-950">
    <h2 className="text-3xl font-bold text-center text-white mb-10">Language Categories</h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {languages.map((lang) => (
        <Link
          to={`/find-tutors/${lang.name.toLowerCase()}`}
          key={lang.id}
          className="flex items-center p-5 bg-blue-900 rounded-lg shadow-lg transform transition duration-300 hover:-translate-y-1 hover:bg-blue-800 cursor-pointer"
        >
          <div className="w-12 h-12 bg-blue-500 mr-4 rounded"></div>
          <span className="flex-1 font-semibold text-lg text-white">{lang.name} Tutors</span>
          <FaArrowRight className="text-blue-300" />
        </Link>
      ))}
    </div>
  </div>

  {/* New Section 1: Testimonials */}
  <div className="py-16 bg-blue-900">
    <h2 className="text-3xl font-bold text-center text-white mb-10">What Our Students Say</h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="p-6 bg-blue-800 rounded-lg shadow-lg text-white transform transition duration-300 hover:-translate-y-1">
        <p>"The tutors are extremely knowledgeable and helped me improve my English skills quickly!"</p>
        <h4 className="mt-4 font-semibold">- Sarah J.</h4>
      </div>
      <div className="p-6 bg-blue-800 rounded-lg shadow-lg text-white transform transition duration-300 hover:-translate-y-1">
        <p>"I love learning at my own pace. Flexible and fun!"</p>
        <h4 className="mt-4 font-semibold">- Michael R.</h4>
      </div>
      <div className="p-6 bg-blue-800 rounded-lg shadow-lg text-white transform transition duration-300 hover:-translate-y-1">
        <p>"Finding tutors was super easy. Highly recommend this platform."</p>
        <h4 className="mt-4 font-semibold">- Aisha K.</h4>
      </div>
    </div>
  </div>

 
  <div className="py-16 bg-gradient-to-r from-blue-800 to-blue-600 text-white text-center">
    <h2 className="text-4xl font-bold mb-6">Ready to Start Learning?</h2>
    <p className="mb-8 text-lg max-w-2xl mx-auto">
      Join thousands of learners and find your perfect tutor today. Flexible schedules, expert guidance, and personalized lessons await you!
    </p>
    <Link to="/register" className="btn btn-lg bg-white text-blue-800 font-bold rounded-full shadow-lg hover:bg-gray-100 transition">
      Get Started
    </Link>
  </div>
</>

);
};

export default Banner;
