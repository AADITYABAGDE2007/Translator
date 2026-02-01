import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <div className="text-white font-bold text-xl tracking-wide">
          <i class="fa-solid fa-globe"></i> Translator
          </div>
          <div className="flex space-x-6">
            <Link
              to="/"
              className="text-white hover:text-yellow-300 transition-colors duration-300"
            >
              <i class="fa-solid fa-language"></i> Translator
            </Link>
            <Link
              to="/random"
              className="text-white hover:text-yellow-300 transition-colors duration-300"
            >
              Random String
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}