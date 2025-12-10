// import { useContext } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "./Title";

// const CartTotal = () => {
//   const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

//   return (
//     <div className="w-full">
//       <div className="text-2xl">
//         <Title text1={"CART"} text2={"TOTALS"} />
//       </div>
//       <div className="flex flex-col gap-2 mt-2 text-sm">
//         <div className="flex justify-between">
//           <p> Subtotal</p>
//           <p>
//             {currency}
//             {getCartAmount()}
//           </p>
//         </div>
//         <hr />
//         <div className="flex justify-between">
//           <p>Shipping Fee</p>
//           <p>
//             {currency}
//             {delivery_fee}.00
//           </p>
//         </div>
//         <hr />
//         <div className="flex justify-between">
//           <b>Total</b>
//           <b>
//             {currency}
//             {getCartAmount() === 0
//               ? 0
//               : (getCartAmount() + delivery_fee).toFixed(2)}
//           </b>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CartTotal;
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  const subtotal = getCartAmount();
  const total = subtotal > 0 ? (subtotal + delivery_fee).toFixed(2) : 0;

  return (
    <div className="w-full">
      <div className="text-2xl mb-4">
        <Title text1={"ORDER"} text2={"SUMMARY"} />
      </div>
      <div className="flex flex-col gap-3 text-sm text-gray-700">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p className="font-medium">
            {currency}
            {subtotal.toFixed(2)}
          </p>
        </div>
        <hr />
        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p className="font-medium">
            {currency}
            {delivery_fee.toFixed(2)}
          </p>
        </div>
        <hr />
        <div className="flex justify-between text-base font-semibold text-black">
          <p>Total</p>
          <p>
            {currency}
            {total}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-4">
        Taxes and discounts calculated at checkout.
      </p>
    </div>
  );
};

export default CartTotal;
