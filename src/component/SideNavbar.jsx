import { useState } from "react";
import Text from "./Text";
import Dashboard from "../page/Dashboard";
import Cou from "./Cou";
import Earning_Table from "./Earning_Table";
// import Dashboard from "../page/Dashboard";
// import Patients from "../page/Patients";
// import DoctorSchedule from "../page/DoctorSchedule";
// import Appointment from "../page/Appointment";
// import Chats from "../page/Chats";
// import Consultation from "../page/Consultation";

function SideNavbar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openWallet, setOpenWallet] = useState(false);
  const [openAffiliate, setOpenAffiliate] = useState(false);

  // Track selected page
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { icon: "./assets/List → Item → Link.png", label: "Dashboard" },
    { icon: "./assets/List → Item → Link (1).png", label: "Patients" },
    { icon: "./assets/List → Item → Link (3).png", label: "Doctor Schedule" },
    { icon: "./assets/List → Item → Link (2).png", label: "Appointment" },
    { icon: "./assets/List → Item → Link (4).png", label: "Chats" },
    { icon: "./assets/List → Item → Link (5).png", label: "Consultation" },
  ];

  // Function to render correct component
  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Patients":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">THIS IS PATIENT PAGE</h1>;
      case "Doctor Schedule":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">THIS IS DOCTOR SCHEDULE</h1>;
      case "Appointment":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">THIS IS APPOINTMENT PAGE</h1>;
      case "Chats":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">THIS IS CHATS PAGE</h1>;
      case "Consultation":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">THIS IS CONSULTATION</h1>;
      case "Received Money":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">Wallet → Received Money</h1>;
      case "Failed Money":
        return <h1 className="text-[#9C9C9C] font-bold font-sans">Wallet → Failed Money</h1>;
      case "Affiliate Dashboard":
        return <Dashboard />;
      case "Referral Tool":
        return <Cou />;
      case "Earning History":
        return <Earning_Table /> ;
      default:
        return <h1 className="text-xl font-semibold">Select a page</h1>;
    }
  };

  return (
    <div className="flex mt-20 ">
      {/* Sidebar */}
      <aside
        className={`bg-white border-r border-gray-200 h-150 mt-5 rounded-3xl border-t overflow-auto transition-all duration-300 shadow-lg  ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 m-2 bg-gray-100 rounded hover:bg-gray-200 cursor-pointer"
        >
          {collapsed ? "›" : "‹"}
        </button>
        <h1 className="text-2xl font-semibold">Main</h1>

        <nav className="mt-4 space-y-2 ">
          {/* Regular Menu Items */}
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              className={`flex items-center px-4 py-2 w-full text-left hover:bg-gray-100 rounded cursor-pointer ${
                activePage === item.label ? " text-[#3A643B] font-bold" : ""
              }`}
            >
              <img src={item.icon} alt={item.label} className="h-7 w-7" />
              {!collapsed && <span className="ml-3">{item.label}</span>}
            </button>
          ))}

          {/* Wallet with Submenu */}
          <div>
            <button
              onClick={() => setOpenWallet(!openWallet)}
              className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-100 rounded"
            >
              <div className="flex items-center">
                <img
                  src="./assets/List → Item → Link (6).png"
                  alt="Wallet"
                  className="h-7 w-7"
                />
                {!collapsed && <span className="ml-3 ">Wallet</span>}
              </div>
              {!collapsed && (
                <svg
                  className={`w-4 h-4 transform transition-transform duration-200 ${
                    openWallet ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 10 6"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              )}
            </button>

            {openWallet && !collapsed && (
              <ul className="pl-12 space-y-1 mt-1">
                {["Received Money", "Failed Money"].map((sub) => (
                  <li key={sub}>
                    <button
                      onClick={() => setActivePage(sub)}
                      className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded w-full text-left"
                    >
                      {sub}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Affiliate with Submenu */}
          <div>
            <button
              onClick={() => setOpenAffiliate(!openAffiliate)}
              className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-100 rounded "
            >
              <div className="flex items-center">
                <img
                  src="./assets/List → Item → Link (7).png"
                  alt="Affiliate"
                  className="h-7 w-7"
                />
                {!collapsed && <span className="ml-3 ">Affiliate</span>}
              </div>
              {!collapsed && (
                <svg
                  className={`w-4 h-4 transform transition-transform duration-200  ${
                    openAffiliate ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 10 6"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 4 4 4-4"
                  />
                </svg>
              )}
            </button>

            {openAffiliate && !collapsed && (
              <ul className="pl-12 space-y-1 mt-1">
                {["Affiliate Dashboard", "Referral Tool", "Earning History"].map(
                  (sub) => (
                    <li key={sub}>
                      <button
                        onClick={() => setActivePage(sub)}
                        className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded w-full text-left"
                      >
                        {sub}
                      </button>
                    </li>
                  )
                )}
              </ul>
            )}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-4">{renderContent()}</div>
    </div>
  );
}

export default SideNavbar;
  