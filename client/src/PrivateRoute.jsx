import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const jwt = localStorage.getItem("jwt");

  if (!jwt) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}