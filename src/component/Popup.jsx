function Popup({ onClose }){
    return(
        <>
           {/* <!-- Modal backdrop & container --> */}
<div class="fixed inset-0   bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-filter backdrop-blur-md  bg-white/10 -webkit-backdrop-filter: blur(6px)  backdrop-invert backdrop-opacity-60">
  <div class="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full mx-auto">
    {/* <!-- Image --> */}
    <div class="flex justify-center mb-4">
      <img src="./assets/Growing income through affiliate program.png" alt="Affiliate illustration" class="w-[12rem] h-auto" />
    </div>
    {/* <!-- Heading --> */}
    <h2 class="text-lg md:text-2xl font-semibold text-[#3A643B] text-center mb-2">
      Introducing Affiliate Earnings
    </h2>
    {/* <!-- Description --> */}
    <p class="text-[#6D6D6D] font-semibold  md:text-base text-center mb-10">
      Start earning by recommending Amrutam products <br /> in your patient routines. <br />
      Get commissions for every successful referral <br /> through your unique link or coupon.
    </p>
    {/* <!-- CTA Button --> */}
    <div class="flex justify-center">
      <button onClick={onClose} class="bg-[#3A643B] hover:bg-green-900 text-white font-bold py-2 px-6 rounded-xl w-full h-[3.2rem]">
        Get Started
      </button>
    </div>
  </div>
</div>

        </>
    )
}
export default Popup;