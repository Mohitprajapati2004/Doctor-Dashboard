function Earning_Table(){
    return(
        <>
        <section className="flex-1 overflow-auto py-6 px-4 sm:px-6 lg:px-12 bg-white rounded ml-2 mr-2 lg:ml-5 lg:mr-5 mb-3">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between w-full mb-6 ">
          {/* Title */}
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            Earning history
          </h2>

          {/* Search + User */}
          <form className="flex items-center  space-x-4 flex-grow max-w-md ">
            <label htmlFor="default-search" className="sr-only">
              Search
            </label>
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <img
                  src="./assets/Form → Link → search-normal.svg.png"
                  alt="search icon"
                  className="h-5 w-5"
                />
              </div>
              <input
                type="search"
                id="default-search"
                required
                placeholder="Search here"
                className="block w-full pl-10  pr-4 py-2 text-sm text-[#3A643B] border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <img
              src="./assets/Link.png"
              alt="User"
              className="h-8 w-8 rounded"
            />
          </form>

          {/* Right-side Buttons */}
          <div className="flex items-center justify-end space-x-3 mt-2">
            <img src="./assets/Sort by.png" alt="" className="h-10 w-10" />
            <img src="./assets/Sort by (1).png" alt="" className="h-10 w-10" />
          </div>
        </div>

        {/* Table Wrapper for Responsiveness */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">S.no.</th>
                <th className="px-4 py-3 text-left">Product Name</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Time</th>
                <th className="px-4 py-3 text-left">Coupon/Link</th>
                <th className="px-4 py-3 text-left">Commission</th>
                <th className="px-4 py-3 text-left">Earning</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm">
              <tr>
                <td className="px-4 py-3">
                  <input type="checkbox" /> 1
                </td>
                <td className="py-3 flex items-center gap-3 text-[#797979]">
                  <img
                    src="./assets/image 252.png"
                    alt=""
                    className="rounded-full h-6 w-6"
                  />
                   Amrutam Nari Sondarya Malt
                </td>
                <td className="px-4 py-3 text-[#797979]">19 Oct, 2024</td>
                <td className="px-4 py-3 text-[#797979]">04:10 PM</td>
                <td className="px-4 py-3 text-[#797979]">AMU2344</td>
                <td className="px-4 py-3 text-[#797979]">15%</td>
                <td className="px-4 py-3 text-[#797979]">INR 120</td>
                <td className="px-4 py-3 text-[#15C26B] font-bold">Paid</td>
               
              </tr>
              {/* repeat other rows here */}
            </tbody>
            <tbody className="text-gray-700 text-sm">
              <tr>
                <td className="px-4 py-3">
                  <input type="checkbox" /> 2
                </td>
                <td className="py-3 flex items-center gap-3 text-[#797979]">
                  <img
                    src="./assets/image 252.png"
                    alt=""
                    className="rounded-full h-6 w-6"
                  />
                   Amrutam Nari Sondarya Malt
                </td>
                <td className="px-4 py-3 text-[#797979]">19 Oct, 2024</td>
                <td className="px-4 py-3 text-[#797979]">04:10 PM</td>
                <td className="px-4 py-3 text-[#797979]">AMU2344</td>
                <td className="px-4 py-3 text-[#797979]">15%</td>
                <td className="px-4 py-3 text-[#797979]">INR 112</td>
                <td className="px-4 py-3 text-[#15C26B] font-bold">Paid</td>
                
              </tr>
              {/* repeat other rows here */}
            </tbody>
            <tbody className="text-gray-700 text-sm">
              <tr>
                <td className="px-4 py-3">
                  <input type="checkbox" /> 3
                </td>
                <td className="py-3 flex items-center gap-3 text-[#797979]">
                  <img
                    src="./assets/image 252.png"
                    alt=""
                    className="rounded-full h-6 w-6"
                  />
                   Amrutam Nari Sondarya Malt
                </td>
                <td className="px-4 py-3 text-[#797979]">18 Oct, 2024</td>
                <td className="px-4 py-3 text-[#797979]">04:10 PM</td>
                <td className="px-4 py-3 text-[#797979]">AMU2344</td>
                <td className="px-4 py-3 text-[#797979]">25%</td>
                <td className="px-4 py-3 text-[#797979]">INR 82</td>
                <td className="px-4 py-3 text-[#EC4F3C] font-bold">Pending</td>
                
              </tr>
              {/* repeat other rows here */}
            </tbody>
          </table>
        </div>
        {/* this is bottom section  */}
        <div class="flex flex-col md:flex-row items-center justify-between w-full px-4 py-2">
  {/* <!-- Left side: Page number label --> */}
  <div class="text-sm text-gray-700">
    <p className="text-[#9C9C9C] font-semibold">Rows per page : 8</p>
  </div>

  {/* <!-- Right side: Range and icons --> */}
  <div class="mt-2 md:mt-0 flex items-center text-sm text-gray-700">
    <span class="mr-4 text-[#9C9C9C] font-semibold">1-8 of 80</span>
    <div class="flex gap-2">
      <button className="cursor-pointer">
      <img src="./assets/Group 427319274.png" alt="Icon 1" class="w-6 h-6 object-contain"/>
      </button>
      <button  className="cursor-pointer">
      <img src="./assets/Group 427319274.png" alt="Icon 2" class="w-6 h-6 object-contain"/>
      </button>
    </div>
  </div>
</div>
      </section>
        </>
    )
}
export default Earning_Table;