import React, { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

import { Navigate, useNavigate } from "react-router";

export default function ProtectedRouting({ children }) {
  const { token } = useContext(AuthContext);
  if (token) {
    return children;
  } else {
    return <Navigate to={"/login"} />;
  }
}
