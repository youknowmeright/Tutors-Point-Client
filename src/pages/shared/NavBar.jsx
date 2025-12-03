// import React, { useContext } from 'react';
// import { Link, NavLink } from 'react-router';
// import { AuthContext } from '../../Context/AuthContext/AuthContext.jsx';

// const NavBar = () => {
//   const { user, SignOutUser, googleSignIn } = useContext(AuthContext);

//   const handleSignOut = () => {
//     SignOutUser()
//       .then(() => console.log("User signed out successfully"))
//       .catch((error) => console.error("Error signing out:", error));
//   };

//   const handleGoogleLogin = () => {
//     googleSignIn()
//       .then(() => console.log("Google login successful"))
//       .catch((error) => console.error("Google login error:", error));
//   };

//   return (
//     <div className="navbar bg-base-100 shadow-sm">
//       <div className="navbar-start">
//         <div className="dropdown">
//           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M4 6h16M4 12h8m-8 6h16"
//               />
//             </svg>
//           </div>
//         </div>

//         <a className="btn btn-ghost text-xl">Tutor-Portal</a>
//       </div>

//       <div className="navbar-center hidden lg:flex">
//         <ul className="menu menu-horizontal px-1 space-x-4">
//           <NavLink
//             to="/home"
//             className={({ isActive }) =>
//               isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"
//             }
//           >
//             Home
//           </NavLink>
//           <NavLink
//             to="/find-tutors"
//             className={({ isActive }) =>
//               isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"
//             }
//           >
//             Find Tutors
//           </NavLink>
//           <NavLink
//             to="/add-tutorials"
//             className={({ isActive }) =>
//               isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"
//             }
//           >
//             Add Tutorials
//           </NavLink>
//           <NavLink
//             to="/my-tutorials"
//             className={({ isActive }) =>
//               isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"
//             }
//           >
//             My Tutorials
//           </NavLink>
//           <NavLink
//             to="/my-booked-tutors"
//             className={({ isActive }) =>
//               isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"
//             }
//           >
//             My Booked Tutors
//           </NavLink>
//         </ul>
//       </div>

//       <div className="navbar-end space-x-3">
//         {user ? (
//           <div className="flex items-center gap-3">
//             {/* Profile picture with hover name */}
//             {user.photoURL && (
//               <div className="tooltip tooltip-bottom" data-tip={user.displayName || "User"}>
//                 <img
//                   src={user.photoURL}
//                   alt="profile"
//                   className="w-10 h-10 rounded-full cursor-pointer"
//                 />
//               </div>
//             )}

//             <button
//               onClick={handleSignOut}
//               className="px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900 transition-colors"
//             >
//               Logout
//             </button>

           
//           </div>
//         ) : (
//           <div className="flex flex-wrap gap-3">
//             <NavLink
//               to="/register"
//               className="px-4 py-2 rounded-lg bg-blue-400 text-white hover:bg-blue-500 transition-colors"
//             >
//               Register
//             </NavLink>
//             <NavLink
//               to="/login"
//               className="px-4 py-2 rounded-lg bg-blue-800 text-white hover:bg-blue-900 transition-colors"
//             >
//               Login
//             </NavLink>
//             {/* Google Sign-In */}
//             <button
//               onClick={handleGoogleLogin}
//               className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
//             >
//               Google Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default NavBar;

import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext.jsx';

const NavBar = () => {
  const { user, SignOutUser, googleSignIn } = useContext(AuthContext);

  const handleSignOut = () => {
    SignOutUser()
      .then(() => console.log("User signed out successfully"))
      .catch((error) => console.error("Error signing out:", error));
  };

  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => console.log("Google login successful"))
      .catch((error) => console.error("Google login error:", error));
  };

  return (
<div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">

      <div className="navbar-start">

        {/* Mobile Menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>

          {/* MOBILE DROPDOWN LIST */}
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[999] p-4 shadow bg-base-100 rounded-box w-52 space-y-2">

            <NavLink
              to="/home"
              className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
            >
              Home
            </NavLink>

            <NavLink
              to="/find-tutors"
              className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
            >
              Find Tutors
            </NavLink>

            <NavLink
              to="/add-tutorials"
              className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
            >
              Add Tutorials
            </NavLink>

            <NavLink
              to="/my-tutorials"
              className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
            >
              My Tutorials
            </NavLink>

            <NavLink
              to="/my-booked-tutors"
              className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
            >
              My Booked Tutors
            </NavLink>

          </ul>
        </div>

        <a className="btn btn-ghost text-xl">Tutor-Portal</a>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-4">

          <NavLink
            to="/home"
            className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"}
          >
            Home
          </NavLink>

          <NavLink
            to="/find-tutors"
            className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"}
          >
            Find Tutors
          </NavLink>

          <NavLink
            to="/add-tutorials"
            className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"}
          >
            Add Tutorials
          </NavLink>

          <NavLink
            to="/my-tutorials"
            className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"}
          >
            My Tutorials
          </NavLink>

          <NavLink
            to="/my-booked-tutors"
            className={({ isActive }) => isActive ? "text-blue-600 font-bold" : "hover:text-blue-400"}
          >
            My Booked Tutors
          </NavLink>

        </ul>
      </div>

      {/* Right side: Auth Section */}
      <div className="navbar-end space-x-3">
        {user ? (
          <div className="flex items-center gap-3">

            {user.photoURL && (
              <div className="tooltip tooltip-bottom" data-tip={user.displayName || "User"}>
                <img
                  src={user.photoURL}
                  alt="profile"
                  className="w-10 h-10 rounded-full cursor-pointer"
                />
              </div>
            )}

            <button
              onClick={handleSignOut}
              className="px-4 py-2 rounded-lg border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900 transition-colors"
            >
              Logout
            </button>

          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <NavLink
              to="/register"
              className="px-4 py-2 rounded-lg bg-blue-400 text-white hover:bg-blue-500 transition-colors"
            >
              Register
            </NavLink>

            <NavLink
              to="/login"
              className="px-4 py-2 rounded-lg bg-blue-800 text-white hover:bg-blue-900 transition-colors"
            >
              Login
            </NavLink>

            <button
              onClick={handleGoogleLogin}
              className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
            >
              Google Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
