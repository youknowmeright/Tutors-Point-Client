import React from 'react';
import { Link } from 'react-router'

const Error404 = () => {
return ( <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-800 to-blue-600 text-white"> <h1 className="text-9xl font-bold mb-6">404</h1> <h2 className="text-3xl font-semibold mb-4">Oops! Page Not Found</h2> <p className="mb-8 text-center max-w-md">
The page you are looking for doesn’t exist or has been moved. Try going back to the homepage. </p> <Link
     to="/"
     className="px-6 py-3 bg-white text-blue-800 font-bold rounded-full shadow-lg hover:bg-gray-100 transition"
   >
Go Home </Link> </div>
);
};

export default Error404;
