import React from "react";
import { Link } from "react-router";
import {
  LayoutDashboard,
  NotebookPen,
  Box,
  CircleDollarSign,
  UserPen,
  ExternalLink,
} from "lucide-react";
const AppSidebar = () => {
  return (
    <>
      <div className="w-64 min-h-screen bg-white border-r px-6 py-6 hidden md:block">
        <img src="./left-side-logo.svg" />
        <ul className="space-y-7 text-gray-600 mt-9 ">
          <li className="flex items-center gap-3 text-sm  ">
            <Link to="/dashboard" className="flex items-center gap-2">
              <LayoutDashboard color="#B6B6B6" />
              Dashboard{" "}
            </Link>
          </li>
          <li className="flex items-center gap-3 text-sm">
            <Link to="/bookings" className="flex items-center gap-2">
              {" "}
              <NotebookPen color="#B6B6B6" /> My Bookings
            </Link>
          </li>
          <li className="flex items-center gap-3 text-sm">
            {" "}
            <Link to="products" className="flex items-center gap-2">
              <Box color="#B6B6B6" />
              My Products
            </Link>
          </li>
          <li className="flex items-center gap-3 text-sm">
            {" "}
            <Link to="finance" className="flex items-center gap-2">
              <CircleDollarSign color="#B6B6B6" />
              My Finance
            </Link>
          </li>
          <li className="flex items-center gap-3 text-sm">
            <Link to="profile" className="flex items-center gap-2">
              <UserPen color="#B6B6B6" />
              My Profile
            </Link>
          </li>
        </ul>
        <div className="absolute bottom-6 left-6 text-sm text-gray-400 border-t-1 border-gray-300 ">
          <li className="flex gap-20 pt-5">
            <Link to=""> Log Out</Link>
            <ExternalLink color="#B6B6B6" />
          </li>
        </div>
      </div>
    </>
  );
};
export default AppSidebar;
