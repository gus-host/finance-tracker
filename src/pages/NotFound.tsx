import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex justify-center pt-10">
      <div>
        <h2 className="text-center text-5xl mb-2">404</h2>
        <p className="text-center text-2xl mb-10">This page was not found</p>
        <div className="flex items-center justify-center">
          {" "}
          <Link
            to="/"
            className="bg-none border border-primary-500 text-primary-500 px-6 py-4 rounded-full text-lg"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
