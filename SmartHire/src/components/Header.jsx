import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // 🔁 Listen for login/logout events
  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChanged", handleAuthChange);
    return () => window.removeEventListener("authChanged", handleAuthChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("authChanged")); // notify all components
    navigate("/");
  };

  return (
    <header className="bg-blue-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Smart-Hire Logo"
            className="h-8 w-auto object-contain rounded"
          />
          <span className="text-2xl font-bold hover:underline">Smart-Hire</span>
        </Link>

        <div className="flex gap-2">
          {!isLoggedIn ? (
            <>
              <Link to="/employer-login">
                <button className="bg-white text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-100 transition-colors">
                  Employer Login
                </button>
              </Link>

              <Link to="/admin-login">
                <button className="bg-white text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-100 transition-colors">
                  Admin Login
                </button>
              </Link>

              <Link to="/student-login">
                <button className="bg-white text-blue-700 px-4 py-2 rounded-md font-medium hover:bg-blue-100 transition-colors">
                  Student Login
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-md font-medium hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
