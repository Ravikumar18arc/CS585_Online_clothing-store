// /* eslint-disable no-unused-vars */
// import { useContext, useState, useEffect } from "react";
// import { ShopContext } from "../context/ShopContext";
// import ProductItem from "../components/Productitem";
// import Title from "../components/Title";
// import axios from "axios";

// const Collection = () => {
//   const { bookList, showSearch, search, backendUrl } = useContext(ShopContext);

//   const [filterProducts, setFilterProducts] = useState([]);
//   const [genres, setGenres] = useState([]);
//   const [selectedGenre, setSelectedGenre] = useState("");
//   const [selectedCondition, setSelectedCondition] = useState("");
//   const [sortType, setSortType] = useState("relevant");

//   // Fetch genres from backend
//   useEffect(() => {
//     const fetchGenres = async () => {
//       try {
//         const res = await axios.get(`${backendUrl}/api/books/genres`);
//         if (res.data.success) setGenres(res.data.genres);
//       } catch (err) {
//         // handle error
//       }
//     };
//     fetchGenres();
//   }, [backendUrl]);

//   // Filter and search logic
//   useEffect(() => {
//     let booksCopy = [...bookList];

//     // Search by title or author
//     if (showSearch && search) {
//       booksCopy = booksCopy.filter(
//         (item) =>
//           item.title.toLowerCase().includes(search.toLowerCase()) ||
//           item.author.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     // Filter by genre
//     if (selectedGenre) {
//       booksCopy = booksCopy.filter((item) => item.genre === selectedGenre);
//     }

//     // Filter by condition
//     if (selectedCondition) {
//       booksCopy = booksCopy.filter(
//         (item) => item.condition === selectedCondition
//       );
//     }

//     // Sorting
//     switch (sortType) {
//       case "low-high":
//         booksCopy.sort((a, b) => a.price - b.price);
//         break;
//       case "high-low":
//         booksCopy.sort((a, b) => b.price - a.price);
//         break;
//       default:
//         // relevant: no sort
//         break;
//     }

//     setFilterProducts(booksCopy);
//   }, [
//     bookList,
//     search,
//     showSearch,
//     selectedGenre,
//     selectedCondition,
//     sortType,
//   ]);

//   return (
//     <div className="flex flex-col pt-10 border-t">
//       {/* Filter Bar */}
//       <div className="flex flex-wrap gap-4 mb-6 items-center">
//         <div>
//           <label className="mr-2 font-medium">Genre:</label>
//           <select
//             value={selectedGenre}
//             onChange={(e) => setSelectedGenre(e.target.value)}
//             className="border px-2 py-1"
//           >
//             <option value="">All</option>
//             {genres.map((g) => (
//               <option key={g} value={g}>
//                 {g}
//               </option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label className="mr-2 font-medium">Condition:</label>
//           <select
//             value={selectedCondition}
//             onChange={(e) => setSelectedCondition(e.target.value)}
//             className="border px-2 py-1"
//           >
//             <option value="">All</option>
//             <option value="new">New</option>
//             <option value="used">Used</option>
//           </select>
//         </div>
//         <div>
//           <label className="mr-2 font-medium">Sort by:</label>
//           <select
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//             className="border px-2 py-1"
//           >
//             <option value="relevant">Relevant</option>
//             <option value="low-high">Price: Low to High</option>
//             <option value="high-low">Price: High to Low</option>
//           </select>
//         </div>
//       </div>

//       {/* Product List */}
//       <div className="flex-grow">
//         <div className="flex justify-between text-base sm:text-2xl mb-4">
//           <Title text1={"ALL"} text2={"BOOKS"} />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {filterProducts.length > 0 ? (
//             filterProducts.map((item) => (
//               <ProductItem
//                 key={item.id}
//                 image={item.cover_image}
//                 name={item.title}
//                 id={item.id}
//                 price={item.price}
//                 condition={item.condition}
//               />
//             ))
//           ) : (
//             <p>No products available</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;
/* eslint-disable no-unused-vars */
import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "../components/ProductItem";
import Title from "../components/Title";
import axios from "axios";

const Collection = () => {
  const { productList, showSearch, search, backendUrl, currency } =
    useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortType, setSortType] = useState("relevant");

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/products/categories`);
        if (res.data.success) setCategories(res.data.categories);
      } catch (err) {
        console.error("Error fetching categories", err);
      }
    };
    fetchCategories();
  }, [backendUrl]);

  // Filter + sort logic
  useEffect(() => {
    let filtered = [...productList];

    // Search by name or brand
    if (showSearch && search) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.brand?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by price range
    filtered = filtered.filter(
      (item) => item.price >= priceRange[0] && item.price <= priceRange[1]
    );

    // Sort
    switch (sortType) {
      case "low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilterProducts(filtered);
  }, [productList, search, showSearch, selectedCategory, priceRange, sortType]);

  return (
    <div className="flex flex-col pt-10 border-t">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-6 mb-8 items-center justify-between bg-[#F9F9F9] p-4 rounded-lg shadow-sm">
        {/* Category Filter */}
        <div>
          <label className="mr-2 font-medium text-gray-800">Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#E6C744]"
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Slider */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="font-medium text-gray-800">Price:</label>
          <input
            type="range"
            min="0"
            max="2000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-40 accent-[#E6C744]"
          />
          <span className="text-sm text-gray-600">
            Up to {currency}
            {priceRange[1]}
          </span>
        </div>

        {/* Sort By */}
        <div>
          <label className="mr-2 font-medium text-gray-800">Sort by:</label>
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#E6C744]"
          >
            <option value="relevant">Relevant</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product List */}
      <div className="flex-grow">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterProducts.length > 0 ? (
            filterProducts.map((item) => (
              <ProductItem
                key={item.id}
                id={item.id}
                name={item.name}
                price={item.price}
                brand={item.brand}
                category={item.category}
                images={item.images}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No products available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collection;
