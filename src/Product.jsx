function Product(){
    function onProductChange() {
        const linkInput = document.getElementById('productLink');
        const couponInput = document.getElementById('couponCode');
        const img = document.getElementById('productImage');
        const sel = document.getElementById('product');
        
        if (sel.value) {
          linkInput.value = sel.value;
          couponInput.value = 'AMU7382478'; // Example coupon
          img.src = 'image 252.png'; // Example image, replace with actual
          img.classList.remove('hidden');
        } else {
          linkInput.value = '';
          couponInput.value = '';
          img.classList.add('hidden');
        }
      }
      
      async function copyToClipboard(elementId) {
        const text = document.getElementById(elementId).value;
        try {
          await navigator.clipboard.writeText(text);
          alert('Copied to clipboard!');
        } catch (err) {
          console.error('Failed to copy: ', err);
        }
      }
    return(
        <>
        <body class="bg-gray-100 py-10">
  <section class="max-w-4xl mx-auto bg-white shadow rounded-lg p-6 space-y-6">
    <h2 class="text-lg font-bold text-gray-800">Product Link/Coupon</h2>
    
    {/* <!-- Product Select --> */}
    <div class="">
      <label for="product" class="block text-sm p-2 font-medium  text-gray-700  bg-white ">
        Enter the name of Product <span class="text-red-500">*</span>
      </label>
      <select  id="product"
              class=" w-[32rem] bg-gray-50 border border-gray-300 rounded-lg p-2 text-[#797979]  focus:ring-green-500 focus:border-green-500 " 
              onchange="onProductChange()">
        
        <option value="https://www.amrutam.global/nari-sondarya-malt?" class="text-[#797979]">Amrutam Nari Sondarya Malt</option>
      </select>
      <p class="text-xs text-gray-500 mt-1">
        Enter or select the name of product you want to refer to your patient.
      </p>
    </div>
    
    {/* <!-- Product Preview --> */}
    <div class="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
      <img id="productImage" src="./assets/image 252.png" alt="Product" class="w-48 h-48 object-cover rounded-lg hidden sm:block"/>
      <div class="flex-1 space-y-4">
        {/* <!-- Product Link --> */}
        <div>
          <label for="productLink" class="block text-sm font-semibold text-gray-700">Product Link</label>
          <div class="flex gap-4">
            <input type="text" id="productLink" readonly
                   class="w-[32rem] bg-gray-100 border border-gray-300 rounded-lg p-2"
                   placeholder="https://www.amrutam.global//nari-sondarya-malt?"/>
            <button class="bg-[#3A643B] hover:bg-green-700 text-white w-28 px-4 rounded-lg"
                    onclick="copyToClipboard('productLink')">Copy</button>
          </div>
        </div>
        {/* <!-- Product Coupon Code --> */}
        <div>
          <label for="couponCode" class="block text-sm font-semibold text-gray-700">Product Coupon Code</label>
          <div class="flex gap-4">
            <input type="text" id="couponCode" readonly
                   class=" w-[32rem] bg-gray-100 border border-gray-300 rounded-lg p-2"
                   placeholder="AMU7382478"/>
            <button class="bg-[#3A643B] hover:bg-green-700 text-white px-4 w-28 rounded-lg"
                    onclick="copyToClipboard('couponCode')">Copy</button>
          </div>
        </div>
      </div>
    </div>
    
    {/* <!-- Note --> */}
    <p class="text-sm text-gray-500">
      <strong>Note:</strong> Share <em>link/coupon</em> with your patient. For every purchase someone makes using your Link/Coupon, you get credit.
    </p>
  </section>

 
</body>
        </>
    )
}
export default Product;