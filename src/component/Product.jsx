import { useState, useEffect } from "react";
import Card from "./card";

function Product({ product }) {
  const [productLink, setProductLink] = useState("");
  const [couponCode, setCouponCode] = useState("");

  useEffect(() => {
    if (product) {
      setProductLink(product);
      setCouponCode("AMU7382478"); // Example coupon
    }
  }, [product]);

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  }

  return (
    <div className="bg-gray-100 py-10 min-h-screen ">
      <section className="max-w-auto ml-3 mr-3  mx-auto bg-white shadow rounded-lg p-6 space-y-6">
        <h2 className="text-lg font-bold text-gray-800">Product Link/Coupon</h2>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <input
                  type="text"
                  id="productLink"
                  value={productLink}
                  readOnly
                  className="w-full sm:w-[32rem] text-gray-400 bg-gray-100 border border-gray-300 rounded-lg p-2"
                  placeholder="https://www.amrutam.global/nari-sondarya-malt?"
                  
                />
                
              </div>

        {/* Product Preview */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <img
            src="./assets/image 252.png"
            alt="Product"
            className="w-full sm:w-48 h-48 object-cover rounded-lg"
          />
          <div className="flex-1 space-y-4">
            {/* Product Link */}
            <div>
              <label
                htmlFor="productLink"
                className="block text-sm font-semibold text-gray-700"
              >
                Product Link
              </label>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <input
                  type="text"
                  id="productLink"
                  value={productLink}
                  readOnly
                  className="w-full sm:w-[32rem] bg-gray-100 border border-gray-300 rounded-lg p-2"
                  placeholder="https://www.amrutam.global/nari-sondarya-malt?"
                />
                <button
                  onClick={() => copyToClipboard(productLink)}
                  className="bg-[#3A643B] hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full sm:w-28"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Product Coupon Code */}
            <div>
              <label
                htmlFor="couponCode"
                className="block text-sm font-semibold text-gray-700"
              >
                Product Coupon Code
              </label>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <input
                  type="text"
                  id="couponCode"
                  value={couponCode}
                  readOnly
                  className="w-full sm:w-[32rem] bg-gray-100 border border-gray-300 rounded-lg p-2"
                  placeholder="AMU7382478"
                />
                <button
                  onClick={() => copyToClipboard(couponCode)}
                  className="bg-[#3A643B] hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full sm:w-28"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Note */}
        <p className="text-sm text-gray-500">
          <strong>Note:</strong> Share <em>link/coupon</em> with your patient.
          For every purchase someone makes using your Link/Coupon, you get
          credit.
        </p>
      </section>
      <Card />
      {/* Cart Discount Section */}
      <section className="max-w-auto ml-6 mr-6 mx-auto mt-6 p-6 bg-white rounded-lg shadow items-center justify-end">
        <h2 className="text-lg font-medium text-gray-800 mb-4">Cart Discount</h2>
        <form className="flex flex-col space-y-4 h-full ">
          
          {/* Discount Input */}
          <div className="flex flex-col">
            <label htmlFor="discount" className="text-sm font-medium text-gray-700 mb-1">
              Discount Code
            </label>
            <input
              id="discount"
              placeholder="DRLIAM2374"
              className="w-auto md:w-[501px] bg-gray-50 border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-green-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-[#101018] font-bold">
              Note: Share this Link/Coupon with your patient. For every purchase someone makes using your Link/Coupon, you get credit.
            </p>
          </div>

          {/* Copy Button */}
          <button
            type="button"
            className="self-end bg-[#3A643B] text-white font-semibold rounded-lg px-6 py-2 hover:bg-green-700 transition w-auto sm:w-[8rem]  whitespace-nowrap"
          >
            Copy
          </button>
        </form>
      </section>
    </div>
  );
}

export default Product;