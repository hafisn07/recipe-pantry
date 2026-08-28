import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// This is the frontend's version of backend "auth middleware":
// a backend middleware checks the request for a valid token before
// letting it reach the route handler. Here we check the logged-in
// user before letting the visitor reach the page.
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
