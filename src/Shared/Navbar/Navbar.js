import React from 'react'
import { useAuthState } from 'react-firebase-hooks/auth';
import { Link, useNavigate } from 'react-router-dom';
import auth from '../../Firebase/Firebase.init';
import { signOut } from 'firebase/auth';

const Navbar = () => {
  const [user, loading, error] = useAuthState(auth);
  const navigate = useNavigate();

  const logout = () => {
    signOut(auth);
    localStorage.removeItem("accessToken");
    navigate("/");
  };

  return (
    <header className="mb-2 px-4 shadow">
      <div className="relative mx-auto flex max-w-screen-lg flex-col py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link className="flex items-center text-2xl font-black" to="/">
          <span className="mr-2 text-3xl text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em"
              viewBox="0 0 24 24">
              <path fill="currentColor" d="M6.925 16.875Q5.2 16.225 4.1...Z" />
            </svg>
          </span>
          <span>BD-MART</span>
        </Link>

        <input className="peer hidden" type="checkbox" id="navbar-open" />
        <label htmlFor="navbar-open" className="absolute right-0 mt-1 cursor-pointer text-xl sm:hidden">
          <span className="sr-only">Toggle Navigation</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="0.88em" height="1em" viewBox="0 0 448 512">
            <path fill="currentColor" d="M0 96c0-17.7...z" />
          </svg>
        </label>

        <nav aria-label="Header Navigation" className="peer-checked:block hidden pl-2 py-6 sm:block sm:py-0">
          <ul className="flex flex-col gap-y-4 sm:flex-row sm:gap-x-8">
            <li><Link className="text-gray-600 hover:text-blue-600" to="/">Home</Link></li>
            <li><Link className="text-gray-600 hover:text-blue-600" to="/tools">Tools</Link></li>
            <li><Link className="text-gray-600 hover:text-blue-600" to="/about">About</Link></li>
            <li><Link className="text-gray-600 hover:text-blue-600" to="/contact">Contact Us</Link></li>
            {user && <li><Link className="text-gray-600 hover:text-blue-600" to="/dashboard">Dashboard</Link></li>}
            <li>
              {user ? (
                <button
                  className="rounded-xl mt-[-8px] border-2 bg-black px-6 py-2 font-medium text-white"
                  onClick={logout}
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  className="rounded-xl border-2 border-blue-600 px-6 py-2 font-medium text-blue-600 hover:bg-blue-600 hover:text-white"
                  to="/login"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
