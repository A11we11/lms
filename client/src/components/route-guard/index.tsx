import { Navigate, useLocation } from "react-router-dom";
import { Fragment, type ReactNode } from "react";

// Define the shape of the user
interface User {
  role?: string;
}

// Define props for RouteGuard
interface RouteGuardProps {
  authenticated: boolean;
  user?: User | null;
  element: ReactNode;
}

function RouteGuard({ authenticated, user, element }: RouteGuardProps) {
  const location = useLocation();

  console.log(authenticated, user, "useruser");

  if (!authenticated && !location.pathname.includes("/auth")) {
    return <Navigate to="/auth" />;
  }

  if (
    authenticated &&
    user?.role !== "instructor" &&
    (location.pathname.includes("instructor") ||
      location.pathname.includes("/auth"))
  ) {
    return <Navigate to="/home" />;
  }

  if (
    authenticated &&
    user?.role === "instructor" &&
    !location.pathname.includes("instructor")
  ) {
    return <Navigate to="/instructor" />;
  }

  return <Fragment>{element}</Fragment>;
}

export default RouteGuard;
