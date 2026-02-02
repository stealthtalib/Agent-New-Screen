import React from "react";
import { Navigate } from "react-router";
import Layout from "../layout/Layout";

const ProtectedRoutes = () => {
  const user = true; //right // backend left , right 200, 404
  if (!user) {
    return <Navigate to={"/login"} />;
  }
  return <Layout />; // ya re render
};

export default ProtectedRoutes;
