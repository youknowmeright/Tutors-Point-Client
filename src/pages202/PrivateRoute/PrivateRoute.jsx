import React, { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext/AuthContext.jsx";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p className="text-center mt-20 text-blue-400 text-xl">Loading...</p>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
