/* eslint-disable react/prop-types */
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App";

const AddProduct = ({ token }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("");
  const [sizes, setSizes] = useState([]);
  const [brand, setBrand] = useState("");
  const [gender, setGender] = useState("Men");
  const [images, setImages] = useState([""]);
  const [bestseller, setBestseller] = useState(false);
  const [inStock, setInStock] = useState(true);

  const addImageField = () => {
    setImages([...images, ""]);
  };

  const handleImageChange = (index, value) => {
    const updated = [...images];
    updated[index] = value;
    setImages(updated);
  };

  const toggleSize = (size) => {
    if (sizes.includes(size)) {
      setSizes(sizes.filter((s) => s !== size));
    } else {
      setSizes([...sizes, size]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      brand,
      gender,
      images,
      bestseller,
      inStock,
    };

    try {
      const response = await axios.post(
        backendUrl + "/api/products/add",
        payload,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Product added successfully!");

        // Reset form
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubCategory("");
        setSizes([]);
        setBrand("");
        setGender("Men");
        setImages([""]);
        setBestseller(false);
        setInStock(true);
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const presetSizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg"
    >
      <h2 className="text-2xl font-semibold">Add New Product</h2>

      <div>
        <label>Name</label>
        <input
          className="w-full px-3 py-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          className="w-full px-3 py-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Price</label>
        <input
          type="number"
          step="0.01"
          className="w-full px-3 py-2 border rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      {/* Category / SubCategory */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label>Category</label>
          <select
            className="w-full px-3 py-2 border rounded"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>

        <div className="flex-1">
          <label>Sub Category</label>
          <input
            className="w-full px-3 py-2 border rounded"
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            placeholder="T-shirt, Jeans, Shoes"
          />
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label>Sizes</label>
        <div className="flex gap-3 flex-wrap mt-2">
          {presetSizes.map((size) => (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-4 py-1 rounded border ${
                sizes.includes(size)
                  ? "bg-black text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label>Brand</label>
        <input
          className="w-full px-3 py-2 border rounded"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
      </div>

      {/* Gender */}
      <div>
        <label>Gender</label>
        <select
          className="w-full px-3 py-2 border rounded"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>
      </div>

      {/* Images */}
      <div>
        <label>Image URLs</label>
        {images.map((img, i) => (
          <input
            key={i}
            value={img}
            onChange={(e) => handleImageChange(i, e.target.value)}
            className="w-full px-3 py-2 border rounded mt-2"
            placeholder="https://example.com/img.jpg"
          />
        ))}
        <button
          type="button"
          onClick={addImageField}
          className="mt-3 px-4 py-2 bg-black text-white rounded"
        >
          + Add More Images
        </button>
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={bestseller}
            onChange={() => setBestseller(!bestseller)}
          />
          Bestseller
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={inStock}
            onChange={() => setInStock(!inStock)}
          />
          In Stock
        </label>
      </div>

      <button type="submit" className="w-40 py-3 bg-black text-white rounded">
        Add Product
      </button>
    </form>
  );
};

export default AddProduct;
