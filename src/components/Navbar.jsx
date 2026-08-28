import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-orange-500 text-white" : "text-gray-600 hover:bg-gray-100"
  }`;

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <span className="text-xl font-bold text-orange-600">Recipe Pantry</span>
      <div className="flex gap-2">
        <NavLink to="/" end className={linkClasses}>
          Home
        </NavLink>
        <NavLink to="/products" className={linkClasses}>
          Products
        </NavLink>
        <NavLink to="/favourites" className={linkClasses}>
          Favourites
        </NavLink>
      </div>
    </nav>
  );
}
