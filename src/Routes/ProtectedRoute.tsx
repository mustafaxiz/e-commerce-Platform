import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

type Props = {
  children: React.ReactNode;
};

const ProtectedRoute = ({ children }: Props) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

if (!user) {
  return <Navigate to="/signIn" />;
}

  return <>{children}</>;
};

export default ProtectedRoute;

