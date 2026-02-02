import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      <div className="absolute w-96 h-96 bg-pink-400 rounded-full blur-3xl opacity-30 animate-pulse -top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse delay-1000 top-1/3 -right-20"></div>
      <div className="absolute w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-30 animate-pulse delay-2000 bottom-0 left-1/3"></div>

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-[10rem] md:text-[14rem] font-extrabold tracking-widest drop-shadow-lg animate-bounce">
          404
        </h1>

        <p className="text-xl md:text-2xl font-medium opacity-90">
          Oops! Page Not Found
        </p>

        <p className="mt-2 text-sm md:text-base opacity-80">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 rounded-full bg-white text-indigo-600 font-semibold shadow-lg hover:scale-110 hover:bg-indigo-100 transition-all duration-300"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
