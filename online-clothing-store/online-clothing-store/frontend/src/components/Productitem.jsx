/* eslint-disable react/prop-types */
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const ProductItem = ({
  id,
  name,
  price,
  brand,
  category,
  subCategory,
  images,
}) => {
  const mainImage = images?.[0];
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      className="group block overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Product Image Section */}
      <div className="relative w-full h-[420px] overflow-hidden bg-[#f5f5f5]">
        <img
          src={mainImage}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Bottom-right brand logo (optional text style) */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1">
          <p className="text-white bg-black/30 px-1 text-[10px] sm:text-xs font-medium uppercase tracking-wider">
            {brand || "Nomad Life"}
          </p>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 border-t border-gray-100">
        <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {subCategory || category}
        </p>
        <p className="text-sm sm:text-base font-semibold text-gray-900 mt-2">
          {currency} {price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
