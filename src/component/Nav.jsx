import { useState } from 'react';

function Nav() {
  const [activeTab, setActiveTab] = useState('month');

  return (
    <div className=" mt-3 sm:h-[65px] md:h-16 lg:h-[70px] px-2 sm:px-4 md:px-5 bg-gray-100 rounded-2xl mr-4 ml-4 sm:mr-3 ">
      {/* Tab Navbar */}
      <nav className="flex justify-center items-center space-x-3  sm:space-x-5 md:space-x-6 lg:gap-8 text-base sm:text-lg md:text-xl lg:text-2xl p-2 sm:p-3 md:p-4 font-poppins font-medium tracking-normal whitespace-nowrap">
        {['today', 'week', 'month', 'custom'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={
              'inline-block pb-1 sm:pb-2 ' +
              (activeTab === tab
                ? 'text-green-600 font-semibold border-b-2 border-green-500 cursor-pointer'
                : 'text-gray-600 hover:text-gray-800 border-b-2 border-transparent cursor-pointer')
            }
          >
            {tab === 'today' && 'Today So Far'}
            {tab === 'week' && 'Week So Far'}
            {tab === 'month' && 'Month So Far'}
            {tab === 'custom' && 'Custom'}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Nav;

