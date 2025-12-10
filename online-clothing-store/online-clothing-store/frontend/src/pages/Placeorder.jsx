// /* eslint-disable no-case-declarations */
// import { useContext, useState } from "react";
// import { assets } from "../assets/assets";
// import Title from "../components/Title";
// import CartTotal from "../components/CartTotal";
// import { ShopContext } from "../context/ShopContext";
// import { toast } from "react-toastify";
// import axios from "axios";

// const Placeorder = () => {
//   const [paymentMethod, setpaymentMethod] = useState("cod");
//   const {
//     navigate,
//     backendUrl,
//     token,
//     cartItems,
//     setcartItems,
//     getCartAmount,
//     delivery_fee,
//     bookList,
//   } = useContext(ShopContext);
//   const [formData, setFormData] = useState({
//     firstname: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });

//   const onChangeHandler = (e) => {
//     const name = e.target.name;
//     const value = e.target.value;
//     setFormData((data) => ({ ...data, [name]: value }));
//   };

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     try {
//       let orderItems = [];
//       for (const bookId in cartItems) {
//         if (cartItems[bookId] > 0) {
//           const itemInfo = structuredClone(
//             bookList.find((product) => product.id == bookId)
//           );
//           if (itemInfo) {
//             itemInfo.quantity = cartItems[bookId];
//             orderItems.push(itemInfo);
//           }
//         }
//       }
//       console.log(orderItems);
//       let orderData = {
//         address: formData,
//         items: orderItems,
//         amount: (getCartAmount() + delivery_fee).toFixed(2),
//       };

//       switch (paymentMethod) {
//         case "cod":
//           const response = await axios.post(
//             backendUrl + "/api/order/place",
//             orderData,
//             { headers: { token } }
//           );
//           if (response.data.success) {
//             toast.success(response.data.message);
//             setcartItems({});
//             localStorage.removeItem("cartItems");
//             navigate("/orders");
//           } else {
//             toast.error(response.data.message);
//           }
//           break;
//         // Stripe payment case
//         case "stripe":
//           try {
//             const responseStripe = await axios.post(
//               backendUrl + "/api/order/stripe", // API route to your backend
//               orderData,
//               { headers: { token } } // Passing the token for authentication
//             );

//             console.log(responseStripe.data); // Log the response to see if it's correct

//             if (responseStripe.data.success) {
//               setcartItems({});
//               localStorage.removeItem("cartItems");
//               const { session_url } = responseStripe.data; // Extract session_url
//               console.log("Session URL:", session_url); // Log the session_url for debugging

//               if (session_url) {
//                 // Redirect to Stripe's Checkout page
//                 window.location.replace(session_url);
//               } else {
//                 toast.error("Session URL is missing from the server response.");
//               }
//             } else {
//               toast.error(
//                 responseStripe.data.message || "Failed to initiate payment."
//               );
//             }
//           } catch (error) {
//             console.error("Error with Stripe Payment:", error);
//             toast.error("An error occurred while processing payment.");
//           }
//           break;
//         default:
//           break;
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
//     >
//       {/* -------Left Side----------- */}
//       <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
//         <div className="text-xl sm:text-2xl my-3">
//           <Title text1={"DELIVERY"} text2={"INFORMATION"} />
//         </div>
//         <div className="flex gap-3">
//           <input
//             required
//             name="firstname"
//             value={formData.firstname}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="First name"
//           />
//           <input
//             required
//             name="lastName"
//             value={formData.lastName}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="Last name"
//           />
//         </div>
//         <input
//           required
//           name="email"
//           value={formData.email}
//           onChange={onChangeHandler}
//           type="email"
//           className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//           placeholder="Email address"
//         />
//         <input
//           required
//           name="street"
//           value={formData.street}
//           onChange={onChangeHandler}
//           type="text"
//           className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//           placeholder="Street"
//         />
//         <div className="flex gap-3">
//           <input
//             required
//             name="city"
//             value={formData.city}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="City"
//           />
//           <input
//             required
//             name="state"
//             value={formData.state}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="State"
//           />
//         </div>
//         <div className="flex gap-3">
//           <input
//             required
//             name="zipcode"
//             value={formData.zipcode}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="Zipcode"
//           />
//           <input
//             required
//             name="country"
//             value={formData.country}
//             onChange={onChangeHandler}
//             type="text"
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//             placeholder="Country"
//           />
//         </div>
//         <input
//           required
//           name="phone"
//           value={formData.phone}
//           onChange={onChangeHandler}
//           type="text"
//           className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
//           placeholder="Phone"
//         />
//       </div>

//       {/* -------Right Side------- */}
//       <div className="mt-8">
//         <div className="mt-8 min-w-80">
//           <CartTotal />
//         </div>
//         <Title text1={"PAYMENT"} text2={"METHOD"} />
//         {/* ----------PAYMENT Method Selection----- */}
//         <div className="flex gap-3 flex-col lg:flex-row">
//           <div
//             onClick={() => setpaymentMethod("stripe")}
//             className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
//           >
//             <p
//               className={`min-w-3.5 h-3.5 border rounded-full ${
//                 paymentMethod === "stripe" ? "bg-green-500" : ""
//               }`}
//             ></p>
//             <img className="h-5 mx-4" src={assets.stripe_logo} alt="" />
//           </div>
//           <div
//             onClick={() => setpaymentMethod("cod")}
//             className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
//           >
//             <p
//               className={`min-w-3.5 h-3.5 border rounded-full ${
//                 paymentMethod === "cod" ? "bg-green-500" : ""
//               }`}
//             ></p>
//             <p className="text-gray-500 text-sm font-medium mx-4">
//               CASH ON DELIVERY
//             </p>
//           </div>
//         </div>
//         <div className="w-full text-end mt-8">
//           <button
//             type="submit"
//             className="bg-black text-white py-3 px-16 text-sm"
//           >
//             PLACE ORDER
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default Placeorder;
/* eslint-disable no-case-declarations */
import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";

const Placeorder = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setcartItems,
    getCartAmount,
    delivery_fee,
    productList,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstname: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      // Build order items (productId + size)
      let orderItems = [];
      for (const key in cartItems) {
        const [productId, size] = key.split("_");
        const product = productList.find((p) => String(p.id) === productId);
        if (product) {
          orderItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: cartItems[key],
            size,
          });
        }
      }

      if (orderItems.length === 0) return toast.error("Your cart is empty");

      const orderData = {
        address: formData,
        items: orderItems,
        amount: (getCartAmount() + delivery_fee).toFixed(2),
      };

      switch (paymentMethod) {
        // COD Flow
        case "cod":
          const response = await axios.post(
            `${backendUrl}/api/order/place`,
            orderData,
            { headers: { token } }
          );

          if (response.data.success) {
            toast.success("Order placed successfully!");
            setcartItems({});
            localStorage.removeItem("cartItems");
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        // Stripe Payment Flow
        case "stripe":
          const responseStripe = await axios.post(
            `${backendUrl}/api/order/stripe`,
            orderData,
            { headers: { token } }
          );

          if (responseStripe.data.success) {
            setcartItems({});
            localStorage.removeItem("cartItems");
            const { session_url } = responseStripe.data;
            if (session_url) window.location.replace(session_url);
            else toast.error("Stripe session missing");
          } else {
            toast.error(responseStripe.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while placing the order.");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col lg:flex-row justify-between gap-10 pt-10 min-h-[80vh] border-t bg-[#F9F9F9] px-6 sm:px-10"
    >
      {/* Left Side – Address Form */}
      <div className="flex flex-col gap-4 w-full lg:max-w-[480px] bg-white p-6 rounded-xl shadow-md">
        <div className="text-2xl font-semibold mb-4">
          <Title text1={"DELIVERY"} text2={"DETAILS"} />
        </div>

        <div className="flex gap-3">
          <input
            required
            name="firstname"
            value={formData.firstname}
            onChange={onChangeHandler}
            placeholder="First name"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
          <input
            required
            name="lastName"
            value={formData.lastName}
            onChange={onChangeHandler}
            placeholder="Last name"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
        </div>

        <input
          required
          name="email"
          type="email"
          value={formData.email}
          onChange={onChangeHandler}
          placeholder="Email address"
          className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
        />

        <input
          required
          name="street"
          value={formData.street}
          onChange={onChangeHandler}
          placeholder="Street"
          className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
        />

        <div className="flex gap-3">
          <input
            required
            name="city"
            value={formData.city}
            onChange={onChangeHandler}
            placeholder="City"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
          <input
            required
            name="state"
            value={formData.state}
            onChange={onChangeHandler}
            placeholder="State"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
        </div>

        <div className="flex gap-3">
          <input
            required
            name="zipcode"
            value={formData.zipcode}
            onChange={onChangeHandler}
            placeholder="Zipcode"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
          <input
            required
            name="country"
            value={formData.country}
            onChange={onChangeHandler}
            placeholder="Country"
            className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
          />
        </div>

        <input
          required
          name="phone"
          value={formData.phone}
          onChange={onChangeHandler}
          placeholder="Phone"
          className="border border-gray-300 rounded-md px-3.5 py-2 w-full"
        />
      </div>

      {/* Right Side – Payment & Summary */}
      <div className="flex-1 bg-white p-6 rounded-xl shadow-md h-fit">
        <div className="mb-6">
          <CartTotal />
        </div>

        <Title text1={"PAYMENT"} text2={"METHOD"} />

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div
            onClick={() => setPaymentMethod("stripe")}
            className={`flex items-center gap-3 border rounded-md p-3 cursor-pointer transition-all ${
              paymentMethod === "stripe"
                ? "border-[#E6C744] bg-[#FFFBEA]"
                : "border-gray-300 hover:border-[#E6C744]"
            }`}
          >
            <div
              className={`w-4 h-4 border rounded-full ${
                paymentMethod === "stripe" ? "bg-[#E6C744]" : ""
              }`}
            ></div>
            <img src={assets.stripe_logo} alt="Stripe" className="h-5 ml-2" />
          </div>

          <div
            onClick={() => setPaymentMethod("cod")}
            className={`flex items-center gap-3 border rounded-md p-3 cursor-pointer transition-all ${
              paymentMethod === "cod"
                ? "border-[#E6C744] bg-[#FFFBEA]"
                : "border-gray-300 hover:border-[#E6C744]"
            }`}
          >
            <div
              className={`w-4 h-4 border rounded-full ${
                paymentMethod === "cod" ? "bg-[#E6C744]" : ""
              }`}
            ></div>
            <p className="text-gray-700 text-sm font-medium ml-2">
              Cash on Delivery
            </p>
          </div>
        </div>

        <div className="w-full text-end mt-8">
          <button
            type="submit"
            className="bg-black hover:bg-[#E6C744] hover:text-black text-white py-3 px-10 sm:px-16 text-sm font-semibold rounded-md transition-all"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  );
};

export default Placeorder;
