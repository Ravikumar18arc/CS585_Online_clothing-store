import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./Productitem";

const Latestcollection = () => {
  const { productList } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    // console.log(products); // Check the content of products
    setLatestProducts(productList.slice(0, 5));
  }, [productList]);

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"NEW"} text2={"ARRIVALS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Discover this season’s most wanted styles from top brands and fresh
          new designers. New looks drop every week to elevate your wardrobe.
        </p>
      </div>

      {/* Render products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {latestProducts.map((item, index) => (
          <ProductItem
            key={index}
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
    </div>
  );
};

export default Latestcollection;
