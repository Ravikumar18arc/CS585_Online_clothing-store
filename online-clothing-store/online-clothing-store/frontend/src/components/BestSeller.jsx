import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./Productitem";

const BestSeller = () => {
  const { productList } = useContext(ShopContext);
  const [bestseller, setBestseller] = useState([]);

  useEffect(() => {
    const latestBooks = [...productList].slice(-5).reverse(); // Get last 5 and show newest first
    setBestseller(latestBooks);
  }, [productList]);

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"TRENDING"} text2={"NOW"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          The styles everyone’s talking about this season. Handpicked from our
          best-selling collections and newest drops that redefine everyday
          fashion.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {bestseller.map((item, index) => (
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

export default BestSeller;
