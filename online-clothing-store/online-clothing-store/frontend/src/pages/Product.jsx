import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import { ShopContext } from "../context/ShopContext";
import RelatedProducts from "../components/RelatedProducts";
import { toast } from "react-toastify";

const Product = () => {
  const { productId } = useParams();
  const { productList, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    const product = productList.find((item) => item.id == productId);
    if (product) {
      setProductData(product);
      setMainImage(product.images?.[0]);
    }
  }, [productId, productList]);

  if (!productData)
    return (
      <div className="text-center py-10 text-gray-500">Loading Product...</div>
    );

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size before adding to cart");
      return;
    }
    addToCart(productData.id, selectedSize);
  };

  return (
    <div className="border-t pt-10 px-4 sm:px-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product Section */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Product Images */}
        <div className="flex-1 flex flex-col items-center">
          {/* Main Image */}
          <div className="w-full max-w-md rounded-md overflow-hidden bg-[#F9F9F9] shadow-md max-h-[420px]">
            <img
              src={mainImage}
              alt={productData.name}
              className="w-full h-auto object-cover transition-transform duration-300"
            />
          </div>

          {/* Thumbnail Images */}
          {productData.images?.length > 1 && (
            <div className="flex gap-3 mt-4 flex-wrap justify-center">
              {productData.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`thumb-${index}`}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition-all duration-200 ${
                    mainImage === img
                      ? "border-[#E6C744] scale-105 shadow-md"
                      : "border-gray-200 hover:border-[#E6C744]/70"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-black">
            {productData.name}
          </h1>
          <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">
            {productData.brand} • {productData.category}
          </p>

          {/* Price */}
          <p className="text-2xl font-semibold text-black mt-2 mb-4">
            {currency}
            {productData.price}
          </p>

          {/* Size Selection */}
          <div className="mb-6">
            <p className="text-sm font-medium mb-2 text-gray-700">
              Select Size:
            </p>
            <div className="flex gap-2 flex-wrap">
              {productData.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-md text-sm font-medium ${
                    selectedSize === size
                      ? "bg-[#E6C744] text-black border-[#E6C744]"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#E6C744]"
                  } transition-all duration-200`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed mb-6">
            {productData.description}
          </p>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={!productData.inStock}
            className={`px-8 py-3 text-sm font-semibold rounded-md transition-all duration-300 ${
              productData.inStock
                ? "bg-black text-white hover:bg-[#E6C744] hover:text-black"
                : "bg-gray-400 text-white cursor-not-allowed"
            }`}
          >
            {productData.inStock ? "Add to Cart" : "Out of Stock"}
          </button>

          {/* Extra Info */}
          <div className="mt-8 text-sm text-gray-500">
            <p>✔ 100% Original Products</p>
            <p>🚚 Fast Delivery Available</p>
            <p>↩ Easy 7-Day Return Policy</p>
          </div>
        </div>
      </div>

      {/* Description / Reviews Section */}
      <div className="mt-16">
        <div className="flex border-b">
          <button className="px-5 py-3 text-sm font-medium border-b-2 border-black">
            Description
          </button>
          <button className="px-5 py-3 text-sm text-gray-500 hover:text-black">
            Reviews (122)
          </button>
        </div>
        <div className="p-6 text-sm text-gray-600 bg-[#F9F9F9] rounded-b-xl">
          <p>
            {`The ${productData.name} from ${
              productData.brand
            } brings together comfort and style. 
            Designed for ${
              productData.gender?.toLowerCase() || "everyone"
            }, this ${
              productData.subCategory
            } pairs perfectly with your favorite essentials — built to last and made to stand out.`}
          </p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts
        category={productData.category}
        currentProductId={productData.id}
      />
    </div>
  );
};

export default Product;
