/* eslint-disable react/prop-types */

import { useState, useEffect } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Order = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState(null); // Add error state

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/list`, // Use template literals for better readability
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders.reverse()); // Set the orders if successful
      } else {
        setError(response.data.message); // Handle error messages from the server
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      setError("Failed to fetch orders"); // Set error state on failure
      toast.error(error.message);
    } finally {
      setLoading(false); // Stop loading when the fetch is done
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/order/status",
        { orderId, status: event.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  // Render loading, error, or orders
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold">Orders</h2>
      <div className="mt-2">
        {orders.map((order, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 p-5 md:p-8 my-3 text-xs sm:text-sm text-gray-700 grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start"
          >
            <img className="w-12" src={assets.parcel_icon} alt="Parcel Icon" />

            <div>
              {order.items.length === 0 ? (
                <p>No items found</p>
              ) : (
                order.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start gap-3 py-1">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-10 h-14 object-cover border"
                    />
                    <div>
                      <p className="font-medium">
                        {item.name}{" "}
                        <span className="text-xs text-gray-500 py-2">
                          ({item.size})
                        </span>
                      </p>
                      <p className="text-xs">
                        Quantity: {item.quantity} | Price: {currency}
                        {item.price}
                      </p>
                    </div>
                  </div>
                ))
              )}

              <p className="mt-4 font-medium">
                {order.address.firstname + " " + order.address.lastName}
              </p>
              <p>{order.address.street}</p>
              <p>
                {order.address.city}, {order.address.state},{" "}
                {order.address.country} - {order.address.zipcode}
              </p>
              <p>Phone: {order.address.phone}</p>
            </div>

            <div>
              <p className="font-medium text-sm">Items: {order.items.length}</p>
              <p className="mt-1">
                Method:{" "}
                <span className="inline-block bg-green-100 text-green-800 text-[8px] px-1 py-0.5 rounded-2xl font-bold">
                  {order.payment_method === "COD"
                    ? "Cash on Delivery"
                    : "Stripe"}
                </span>
              </p>
              <p>Payment: {order.payment ? "Done" : "Pending"}</p>
              <p>
                Date:{" "}
                {new Date(order.created_at).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>

            <p className="text-sm font-semibold">
              {currency}
              {order.amount}
            </p>

            <select
              className="p-2 font-semibold"
              value={order.status}
              onChange={(e) => statusHandler(e, order.id)}
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
