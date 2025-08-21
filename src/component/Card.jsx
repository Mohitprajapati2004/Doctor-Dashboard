function Card(){
    return(
        <>
        <section class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white h-[156px] rounded-lg shadow p-6 text-center">
          <h3 class="text-black font-semibold uppercase tracking-wide">Total Coupons clicks</h3>
          <div class="flex justify-center items-center mt-5 gap-4">
            <img src="./assets/div.dash-boxs.png" alt=""/>
          <p class="text-3xl font-bold mt-2 text-[#3A643B]">255 <span class="text-gray-400 text-base">/month</span></p>
          </div>
        </div>
        <div class="bg-white h-[156px] rounded-lg shadow p-6 text-center">
          <h3 class="text-black uppercase font-semibold tracking-wide">Total Order</h3>
          <div class="flex justify-center items-center mt-5 gap-4">
            <img src="./assets/div.dash-boxs (1).png" alt=""/>
          <p class="text-3xl font-bold text-[#3A643B] mt-2">55 <span class="text-gray-400 text-base">/month</span></p>
          </div>
        </div>
        <div class="bg-white h-[156px] rounded-lg shadow p-6 text-center">
          <h3 class="text-black uppercase tracking-wide font-semibold">TotalRevenue </h3>
          <div class="flex justify-center items-center mt-5 gap-4">
            <img src="./assets/div.dash-boxs (2).png" alt=""/>
          <p class="text-3xl font-bold mt-2 text-[#3A643B] whitespace-nowrap">5,540<span class="text-gray-400 text-base">/month</span></p>
          </div>
        </div>
        <div class="bg-white h-[156px] rounded-lg shadow p-6 text-center">
          <h3 class="text-black uppercase tracking-wide font-semibold">Total link/Coupon</h3>
          <div class="flex justify-center items-center mt-5 gap-4">
            <img src="./assets/div.dash-boxs (3).png" alt=""/>
          <p class="text-3xl font-bold mt-2 text-[#3A643B]">5<span class="text-gray-400 text-base">/month</span></p>
          </div>
        </div>
      </section>
        </>
    )
}
export default Card;