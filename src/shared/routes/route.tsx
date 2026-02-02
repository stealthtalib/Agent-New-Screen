import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";
import LoginPage from "@/modules/agent/pages/LoginPage";
import VerificationPage from "@/modules/agent/pages/VerificationPage";
import SignUpPage from "@/modules/agent/pages/SignUpPage";
import AgentSignupDetailPage from "@/modules/agent/pages/AgentSignupDetailPage";
import AgentSignUpOwnerDetailPage from "@/modules/agent/pages/AgentSignUpOwnerDetailPage";
import ErrorPage from "../errors/ErrorBoundary";
import NotFound from "@/modules/agent/pages/NotFound";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoutes />,
    errorElement: <ErrorPage />,

    children: [
      // { path: "", index: true, element: <Navigate to={"/dashboard"} /> },
      // { path: "dashboard", element: <Dashboard /> },
      // { path: "bookings", element: <BookingPage /> },
      // { path: "products", element: <ProductsPage /> },
      // { path: "finance", element: <>Finance Page</> },
      // { path: "profile", element: <>Profile Page</> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
  { path: "/signup", element: <SignUpPage /> },
  { path: "/verify", element: <VerificationPage /> },
  { path: "/agentsign", element: <AgentSignupDetailPage /> },
  { path: "/agentsignowner", element: <AgentSignUpOwnerDetailPage /> },
  { path: "*", element: <NotFound /> },
]);

export default routes;
