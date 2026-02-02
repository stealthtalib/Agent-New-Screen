// import React from "react";

// const ErrorPage = () => {
//   return <div>Helllo my error Page</div>;
// };

// export default ErrorPage;

import { isRouteErrorResponse, useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  console.error("Route Error:", error);

  // 🔹 404 / route error
  if (isRouteErrorResponse(error)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-6xl font-bold text-red-500">{error.status}</h1>
        <p className="mt-4 text-lg">
          {error.statusText || "Something went wrong"}
        </p>

        <Link
          to="/"
          className="mt-6 px-6 py-3 rounded-md bg-[#F1340B] text-white"
        >
          Go Home
        </Link>
      </div>
    );
  }

  // 🔹 JS / runtime error
  if (error instanceof Error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-5xl font-bold text-red-600">Application Error</h1>
        <p className="mt-4 text-gray-600">{error.message}</p>

        <Link
          to="/"
          className="mt-6 px-6 py-3 rounded-md bg-[#F1340B] text-white"
        >
          Go Home
        </Link>
      </div>
    );
  }

  // 🔹 Fallback
  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1>Unexpected error occurred</h1>
    </div>
  );
}
