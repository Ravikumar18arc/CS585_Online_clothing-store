/* eslint-disable react/prop-types */
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./Productitem";

const RelatedProducts = ({ category, currentProductId }) => {
  const { productList } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (productList.length > 0) {
      // Filter out the current product and show items from the same category
      const filtered = productList.filter(
        (product) =>
          product.category === category && product.id !== currentProductId
      );
      setRelated(filtered.slice(0, 5)); // Limit to 5
    }
  }, [productList, category, currentProductId]);

  return (
    <div className="my-20">
      <h2 className="text-3xl font-bold text-center mb-10 text-black">
        You May Also Like
      </h2>

      {related.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductItem
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              brand={item.brand}
              category={item.category}
              subCategory={item.subCategory}
              images={item.images}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-6">
          No related products found.
        </p>
      )}
    </div>
  );
};

export default RelatedProducts;
