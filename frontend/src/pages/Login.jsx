import React, { useState } from 'react';
import image from '../assets/login.png';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../redux/action/authAction';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector((state) => state.auth.error);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const success = await dispatch(loginUser({ email, password }));

      if (success) {
        navigate('/dashboard');
        window.location.reload(); // facultatif
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 mt-10 flex justify-center items-center">
      <div className="max-w-screen-xl m-4 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        {/* Left Section */}
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-6">Login Account</h2>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="mx-auto max-w-xs">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-8 py-4 mt-5 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
              />

              <button
                type="submit"
                className="mt-5 tracking-wide font-semibold bg-green-400 text-white w-full py-4 rounded-lg hover:bg-green-600 transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none"
              >
                <svg
                  className="w-6 h-6 -ml-2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <path d="M20 8v6M23 11h-6" />
                </svg>
                <span className="ml-3">Sign In</span>
              </button>

              {error && (
                <div className="text-red-500 mt-4 text-center text-sm">
                  * Email or password is incorrect
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 bg-green-100  text-center hidden lg:flex items-center justify-center">
          <img src={image} alt="Login visual" className="m-12 w-90 h-90 rounded-full object-cover xl:m-16  " />
        </div>
      </div>
    </div>
  );
};

export default Login;
