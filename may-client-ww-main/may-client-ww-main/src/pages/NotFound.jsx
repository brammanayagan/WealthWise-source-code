

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 px-6">
      <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-slate-900 mb-4">404</h1>

      <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 mb-2">
        Page Not Found
      </h2>

      <p className="text-slate-500 text-center max-w-md mb-8">
        The page you are looking for does not exist or may have been moved.
      </p>

      <Link
        to="/"
        className="bg-slate-900 text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide uppercase hover:bg-slate-800 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;