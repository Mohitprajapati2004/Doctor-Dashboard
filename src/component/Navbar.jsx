
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav className="bg-white shadow-sm  fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl   mx-auto flex items-center justify-between">
        
        {/* Left section */}
        <div className="flex items-center">
          <button onClick={toggleMenu} className="p-2 rounded lg:hidden hover:bg-gray-100">
            {/* Hamburger Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <img src="./assets/image 45.png" alt="Logo" className="h-8 ml-2" />
          <img src="./assets/Link → bar-icon.svg.png" alt="Icon" className="h-5 ml-2 hidden lg:block" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:items-center lg:justify-start lg:space-x-6 ">
          {/* Search form */}
          <form className="max-w-md w-full mr-70 ">
            <div className="relative">
              <div className="absolute inset-y-0  flex items-center pl-3 pointer-events-none">
              <img src="./assets/Form → Link → search-normal.svg.png" alt="Search Icon" className="h-5 w-5" />
              </div>
              <input
                type="search"
                placeholder="Search here"
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </form>

          {/* Icons and Profile */}
          <div className="flex items-center space-x-4">
            {/* Email */}
            <button className="relative h-20 w-20 p-2 rounded cursor-pointer">
              <img src="./assets/Frame 3.png" alt="Email" />
              <span className="absolute top-7 right-8 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            {/* Notifications */}
            <button className="relative p-2 h-20 w-20 rounded cursor-pointer">
              <img src="./assets/List → Item → Link → note-icon-01.svg.png" alt="Notifications" />
              <span className="absolute top-7 right-9  h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            {/* Profile */}
            <div className="flex items-center mr-15 gap-2">
              <div>
                <span className="text-[#3A643B] font-semibold block text-xl whitespace-nowrap">Dr. Liam Michael</span>
                <span className="text-sm font-semibold text-gray-600">Doctor</span>
              </div>
              <img src="./assets/List → Item → Link → user-06.jpg.png" alt="Avatar" className="h-10 w-10 rounded cursor-pointer" />
            </div>
            {/* Settings */}
            <button className="p-2 rounded  h-20 w-20 cursor-pointer">
              <img src="./assets/setting-icon-01.svg fill.png" alt="Settings" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu—renders based on state */}
      {isOpen && (
        <div className="lg:hidden mt-4">
          <form className="mb-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <img src="./assets/Form → Link → search-normal.svg.png" alt="Search Icon" className="h-5 w-5" />
              </div>
              <input
                type="search"
                placeholder="Search here"
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </form>
          <div className="flex flex-col space-y-3">
            <button className="flex items-center p-2 hover:bg-gray-100 rounded">
              <img src="./assets/Frame 3.png" alt="Email" className="h-6 w-6 mr-2" />
              Messages
            </button>
            <button className="flex items-center p-2 hover:bg-gray-100 rounded">
              <img src="./assets/List → Item → Link → note-icon-01.svg.png" alt="Notifications" className="h-6 w-6 mr-2" />
              Notifications
            </button>
            <button className="flex items-center p-2 hover:bg-gray-100 rounded">
              <img src="./assets/List → Item → Link → user-06.jpg.png" alt="Avatar" className="h-6 w-6 rounded mr-2" />
              Dr. Liam Michael (Doctor)
            </button>
            <button className="flex items-center  hover:bg-gray-100 rounded">
              <img src="./assets/setting-icon-01.svg fill.png" alt="Settings" className="h-6 w-6 " />
              Settings
            </button>
          </div>
        </div>
      )}
    </nav>


  )
}

export default Navbar;