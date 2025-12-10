import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/assets";

const Cart = () => {
  const { productList, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);

  const cartData = Object.entries(cartItems)
    .map(([key, quantity]) => {
      const [productId, size] = key.split("_");
      const product = productList.find((p) => String(p.id) === productId);
      return product && quantity > 0
        ? { ...product, quantity, size, key }
        : null;
    })
    .filter(Boolean);

  return (
    <div className="border-t pt-14 px-4 sm:px-8 bg-[#F9F9F9] min-h-screen">
      <div className="text-3xl mb-8 text-center">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      {cartData.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items Section */}
          <div className="flex-1 bg-white rounded-xl shadow-md p-6">
            {cartData.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b py-4 last:border-none"
              >
                {/* Product Info */}
                <div className="flex items-start gap-4 sm:gap-6">
                  <img
                    className="w-20 sm:w-24 rounded-md object-cover"
                    src={item.images?.[0]}
                    alt={item.name}
                  />
                  <div>
                    <p className="text-base sm:text-lg font-semibold text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{item.brand}</p>
                    <p className="text-sm text-gray-700 mt-2 font-medium">
                      {currency}
                      {item.price}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Size: {item.size}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <input
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= 1) updateQuantity(item.key, val);
                        }}
                        type="number"
                        min={1}
                        value={item.quantity}
                        className="w-14 sm:w-20 px-2 py-1 text-center border border-gray-300 rounded focus:border-[#E6C744] outline-none"
                      />
                      <img
                        onClick={() => updateQuantity(item.key, 0)}
                        src={assets.bin_icon}
                        alt="delete"
                        className="w-5 sm:w-6 cursor-pointer hover:opacity-70"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Section */}
          <div className="w-full lg:w-[400px] bg-white rounded-xl shadow-md p-6 h-fit">
            <CartTotal />
            <button
              onClick={() => navigate("/place-order")}
              disabled={cartData.length === 0}
              className={`w-full mt-8 py-3 text-sm font-semibold rounded-md transition-all duration-300 ${
                cartData.length > 0
                  ? "bg-black text-white hover:bg-[#E6C744] hover:text-black"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 py-20 text-lg">
          Your cart is empty.
        </p>
      )}
    </div>
  );
};

export default Cart;
