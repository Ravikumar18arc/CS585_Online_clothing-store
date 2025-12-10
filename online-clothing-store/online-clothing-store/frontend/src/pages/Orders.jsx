/* eslint-disable react-hooks/exhaustive-deps */
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import { toast } from "react-toastify";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        const allItems = [];
        response.data.orders.forEach((order) => {
          let items = order.items;
          if (typeof items === "string") {
            try {
              items = JSON.parse(items);
            } catch {
              items = [];
            }
          }

          items.forEach((item) => {
            allItems.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.payment_method,
              date: order.created_at,
            });
          });
        });

        setOrders(allItems.reverse());
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load orders");
    }
  };

  // Helper: get progress percentage
  const getStatusStep = (status) => {
    switch (status) {
      case "Order Placed":
        return 1;
      case "Shipped":
        return 2;
      case "Out for Delivery":
        return 3;
      case "Delivered":
        return 4;
      default:
        return 1;
    }
  };

  return (
    <div className="border-t pt-16 bg-[#fafafa] min-h-screen px-4 sm:px-10">
      <div className="text-3xl mb-8 text-center">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {orders.length > 0 ? (
        orders.map((item, index) => {
          const step = getStatusStep(item.status);

          return (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-5 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 hover:shadow-lg transition-all duration-300"
            >
              {/* Product Info */}
              <div className="flex items-start gap-5">
                {/* <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-24 h-28 object-cover rounded-lg border border-gray-100"
                /> */}
                <img
                  src={item.image[0]}
                  alt={item.name}
                  className="w-24 h-28 object-cover rounded-lg border border-gray-100"
                />
                <div className="flex flex-col">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 capitalize">
                    {item.brand || item.category}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-700">
                    <p>
                      <span className="font-medium">Size:</span>{" "}
                      {item.size || "M"}
                    </p>
                    <p>
                      <span className="font-medium">Qty:</span>{" "}
                      {item.quantity || 1}
                    </p>
                    <p>
                      <span className="font-medium">Price:</span> {currency}
                      {item.price}
                    </p>
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    Ordered on{" "}
                    <span className="text-gray-700 font-medium">
                      {new Date(item.date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </p>

                  {/* ✅ Order Progress Tracker */}
                  <div className="mt-5">
                    <div className="relative">
                      {/* Progress line background */}
                      <div className="absolute top-3 left-0 w-full h-0.5 bg-gray-200">
                        <div
                          className="h-full bg-[#E6C744] transition-all duration-500"
                          style={{
                            width: `${((step - 1) / 3) * 100}%`,
                          }}
                        ></div>
                      </div>

                      {/* Steps */}
                      <div className="flex items-start justify-between">
                        {[
                          "Order Placed",
                          "Shipped",
                          "Out for Delivery",
                          "Delivered",
                        ].map((label, i) => (
                          <div
                            key={label}
                            className="flex flex-col items-center relative"
                            style={{ width: "25%" }}
                          >
                            <div
                              className={`w-6 h-6 flex items-center justify-center rounded-full border-2 bg-white relative z-10 ${
                                step >= i + 1
                                  ? "bg-[#E6C744] border-[#E6C744]"
                                  : "border-gray-300"
                              }`}
                            >
                              {step >= i + 1 ? (
                                <span className="text-black text-xs font-bold">
                                  ✓
                                </span>
                              ) : (
                                <span className="text-gray-400 text-xs">
                                  {i + 1}
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-xs mt-2 text-center ${
                                step >= i + 1
                                  ? "text-black font-medium"
                                  : "text-gray-400"
                              }`}
                            >
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment & Actions */}
              <div className="flex md:flex-col gap-4 justify-between md:justify-center text-sm text-gray-700">
                <div>
                  <p className="font-medium">Payment Method</p>
                  <p
                    className={`mt-1 text-sm ${
                      item.payment ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.paymentMethod}
                  </p>
                </div>

                <button
                  onClick={fetchOrders}
                  className="px-5 py-2 bg-[#E6C744] text-black rounded-md font-semibold hover:bg-black hover:text-white transition-all duration-300"
                >
                  Track Order
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-center text-gray-500 text-lg py-20">
          You haven’t placed any orders yet.
        </p>
      )}
    </div>
  );
};

export default Orders;
