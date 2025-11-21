import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ count }) => {
  return (
    <>
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow">
        <div>
          <h1 className="text-xl font-bold">LOGO</h1>
        </div>

        <div className="flex items-center gap-6">
          <Link className="text-gray-700 hover:text-blue-600" to="/">
            Home
          </Link>
          <Link className="text-gray-700 hover:text-blue-600" to="/about">
            About
          </Link>
          <Link className="text-gray-700 hover:text-blue-600" to="/contact">
            Contact
          </Link>
          <Link className="text-gray-700 hover:text-blue-600" to="/product">
            Product
          </Link>
        </div>

        <div className="cursor-pointer relative">
          <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-blue-600" />

          <span className="bg-red-500 text-white text-xs h-5 w-5 absolute flex items-center justify-center -top-2 -right-2 rounded-full">
            {count}
          </span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
