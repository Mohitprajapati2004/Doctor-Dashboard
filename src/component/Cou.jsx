import { useState } from "react";
import Product from "./Product";

function Cou() {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [showPractice, setShowPractice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedProduct) {
      setShowPractice(true); // show Practice component
    } else {
      alert("Please select a product first!");
    }
  };

  if (showPractice) {
    // Pass product as props
    return <Product product={selectedProduct} />;
  }

  return (
    <>
      {/* Product Link/Coupon Section */}
      <section className="max-w-auto mx-auto mt-3 p-6 ml-6 mr-6 bg-white rounded-lg shadow">
        <h2 className="text-lg font-medium text-gray-800 mb-4">
          Product Link/Coupon
        </h2>
        <form
          className="flex flex-col space-y-4 h-full"
          onSubmit={handleSubmit}
        >
          {/* Product Select */}
          <div className="flex flex-col">
            <label
              htmlFor="product"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Enter the name of Product <span className="text-red-500">*</span>
            </label>
            <select
              id="product"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-auto md:w-[501px] bg-gray-50 border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select a product</option>
              <option value="https://www.amrutam.global/nari-sondarya-malt?">
                Amrutam Nari Sondarya Malt
              </option>
            </select>
            <p className="mt-1 text-xs text-gray-500">
              Enter or select the name of product you want to refer to your
              patient.
            </p>
          </div>

          {/* Get Button */}
          <button
            type="submit"
            className="self-end bg-[#3A643B] text-white font-semibold rounded-lg px-6 py-2 hover:bg-green-700 transition w-auto sm:w-[8rem]"
          >
            Get
          </button>
        </form>
      </section>

      {/* Cart Discount Section */}
      <section className="max-w-auto ml-6 mr-6 mx-auto mt-6 p-6 bg-white rounded-lg shadow items-center justify-end">
        <h2 className="text-lg font-medium text-gray-800 mb-4">Cart Discount</h2>
        <form className="flex flex-col space-y-4 h-full ">
          {/* Discount Input */}
          <div className="flex flex-col">
            <label
              htmlFor="discount"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Discount Code
            </label>
            <input
              id="discount"
              placeholder="DRLIAM2374"
              className="w-auto md:w-[501px] bg-gray-50 border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:ring-green-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-[#101018] font-bold">
              Note: Share this Link/Coupon with your patient. For every purchase
              someone makes using your Link/Coupon, you get credit.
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
    </>
  );
}

export default Cou;

