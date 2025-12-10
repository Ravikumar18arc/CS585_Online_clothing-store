/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 5;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setcartItems] = useState({});
  const [productList, setProductList] = useState([]);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  // --- Cart Persistence ---
  // Save cart to localStorage on change (if not logged in)
  useEffect(() => {
    if (!token) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems, token]);

  // Load cart from localStorage if not logged in
  useEffect(() => {
    if (!token) {
      const localCart = localStorage.getItem("cartItems");
      if (localCart) {
        setcartItems(JSON.parse(localCart));
      }
    }
  }, [token]);

  // --- Add to Cart ---
  const addToCart = async (productId, size) => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }

    const key = `${productId}_${size}`;
    const product = productList.find((p) => p.id === productId);
    if (!product) return toast.error("Product not found");
    if (!product.inStock) return toast.error("Product is out of stock");

    // Create new cart object with productId_size key
    const newCart = { ...cartItems, [key]: (cartItems[key] || 0) + 1 };
    setcartItems(newCart);

    toast.success(`${product.name} (${size}) added to cart`);

    // If user is logged in, sync with backend
    if (token) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/add`,
          { productId, size, quantity: 1 },
          { headers: { token } }
        );
      } catch (err) {
        toast.error(err.response?.data?.message || err.message);
      }
    }
  };

  // --- Update Cart Quantity ---
  const updateQuantity = async (key, quantity) => {
    const newCart = { ...cartItems };

    if (quantity <= 0) delete newCart[key];
    else newCart[key] = quantity;

    setcartItems(newCart);

    if (token) {
      const [productId, size] = key.split("_");
      try {
        await axios.post(
          `${backendUrl}/api/cart/update`,
          { productId, size, quantity },
          { headers: { token } }
        );
      } catch (err) {
        toast.error(err.response?.data?.message || err.message);
      }
    }
  };

  // --- Get Cart Count ---
  const getCartCount = () =>
    Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);

  // --- Get Cart Amount ---
  const getCartAmount = () => {
    return Object.entries(cartItems).reduce((sum, [key, qty]) => {
      const [productId] = key.split("_");
      const product = productList.find((p) => String(p.id) === productId);
      return product ? sum + product.price * qty : sum;
    }, 0);
  };

  // --- Fetch Book List ---
  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/products/list`);
      if (response.data.success) {
        setProductList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch Products");
    }
  };

  // --- Get User Cart from backend ---
  const getUserCart = async (userToken) => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/get`,
        {},
        { headers: { token: userToken } }
      );

      if (res.data.success) {
        const cartObj = {};
        res.data.cart.forEach((item) => {
          const key = `${item.product_id}_${item.size}`;
          cartObj[key] = item.quantity;
        });
        setcartItems(cartObj);
      }
    } catch (err) {
      console.error("Error loading user cart:", err);
      toast.error(err.response?.data?.message || err.message);
    }
  };

  // --- On mount: fetch books and cart ---
  useEffect(() => {
    fetchList();
  }, []);

  useEffect(() => {
    // If token exists, get user cart from backend
    if (token || localStorage.getItem("token")) {
      const userToken = token || localStorage.getItem("token");
      setToken(userToken);
      getUserCart(userToken);
    }
  }, [token]);

  const value = {
    productList,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setcartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    setToken,
    token,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
