import React, { useState } from 'react';
import { AiOutlineClose, AiOutlineMenu, AiOutlineLogin, AiOutlineUserAdd } from 'react-icons/ai';
import { BsMoon, BsSun } from 'react-icons/bs';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  const handleNav = () => {
    setNav(!nav);
  };

  const navItems = [
    { id: 'home', text: 'Home', to: '/' },
    { id: 'company', text: 'Company', to: '/company' },
  ];

  return (
    <div className='fixed top-0 left-0 w-full p-4 z-50 shadow-md bg-white dark:bg-black flex justify-between items-center h-24 mx-auto px-4 text-black dark:text-white'>
      <h1 className='text-3xl font-bold text-[#00df9a]'>FreelanceFlow.</h1>

      {/* Desktop Menu */}
      <ul className='hidden md:flex items-center gap-4'>
        {navItems.map(item => (
          <li key={item.id} className='p-2 hover:bg-[#00df9a] rounded-xl cursor-pointer duration-300 hover:text-black dark:hover:text-black'>
            <Link to={item.to} id={`${item.id}-link`}>{item.text}</Link>
          </li>
        ))}

        {/* Auth Icon Buttons */}
        <li>
          <Link to="/login" className='p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 duration-300'>
            <AiOutlineLogin size={24} className='text-[#00df9a]' />
          </Link>
        </li>
        <li>
          <Link to="/signup" className='p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 duration-300'>
            <AiOutlineUserAdd size={24} className='text-[#00df9a]' />
          </Link>
        </li>

        {/* Theme Toggle */}
        <button onClick={toggleDarkMode} className='p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 duration-300'>
          {darkMode ? <BsSun size={20} className='text-[#00df9a]' /> : <BsMoon size={20} className='text-[#00df9a]' />}
        </button>
      </ul>

      {/* Mobile Menu Icon */}
      <div onClick={handleNav} className='block md:hidden cursor-pointer'>
        {nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
      </div>

      {/* Mobile Menu */}
      <ul className={
          nav
            ? 'fixed md:hidden left-0 top-0 w-[60%] h-full border-r border-r-gray-900 dark:border-r-gray-300 bg-[#000300] dark:bg-white text-white dark:text-black ease-in-out duration-500'
            : 'fixed top-0 left-[-100%] w-[60%] h-full border-r border-r-gray-900 dark:border-r-gray-300 bg-[#000300] dark:bg-white text-white dark:text-black ease-in-out duration-500'
        }>
        <div className='flex justify-between items-center m-4'>
          <h1 className='text-3xl font-bold text-[#00df9a]'>FreelanceFlow.</h1>
          <button onClick={toggleDarkMode} className='p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 duration-300'>
            {darkMode ? <BsSun size={20} className='text-[#00df9a]' /> : <BsMoon size={20} className='text-[#00df9a]' />}
          </button>
        </div>

        {navItems.map(item => (
          <li key={item.id} className='p-4 border-b border-gray-600 rounded-xl hover:bg-[#00df9a] duration-300 hover:text-black cursor-pointer'>
            <Link to={item.to} id={`${item.id}-link-mobile`} onClick={() => setNav(false)}>{item.text}</Link>
          </li>
        ))}

        {/* Auth Icon Buttons Mobile */}
        <li className='p-4 border-b border-gray-600 flex justify-center'>
          <Link to="/login" onClick={() => setNav(false)} className='p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 duration-300'>
            <AiOutlineLogin size={24} className='text-[#00df9a]' />
          </Link>
        </li>
        <li className='p-4 border-b border-gray-600 flex justify-center'>
          <Link to="/signup" onClick={() => setNav(false)} className='p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 duration-300'>
            <AiOutlineUserAdd size={24} className='text-[#00df9a]' />
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
