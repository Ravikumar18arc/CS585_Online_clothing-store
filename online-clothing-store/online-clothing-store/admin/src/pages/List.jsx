/* eslint-disable react/prop-types */
import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/products/list`);
      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch {
      toast.error("Failed to fetch products");
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/products/remove",
        { id },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success("Product removed");
        fetchList();
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleEditClick = async (product) => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/products/single/${product.id}`,
        { headers: { token } }
      );

      if (res.data.success) {
        const p = res.data.product;

        setEditProduct({
          ...p,
          sizes: Array.isArray(p.sizes) ? p.sizes : [],
          images: Array.isArray(p.images) ? p.images : [],
        });

        setShowModal(true);
      } else {
        toast.error("Product not found");
      }
    } catch (err) {
      toast.error("Failed to fetch product");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...editProduct,
        inStock: editProduct.inStock ? 1 : 0,
        sizes: editProduct.sizes,
        images: editProduct.images,
      };

      const response = await axios.put(
        backendUrl + "/api/products/update",
        payload,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Product updated");
        setShowModal(false);
        fetchList();
      } else toast.error(response.data.message);
    } catch {
      toast.error("Failed to update product");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <p className="mb-2 font-semibold text-xl">All Products</p>

      {/* Header Row */}
      <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] bg-gray-100 py-2 px-3 font-semibold text-sm">
        <p>Image</p>
        <p>Name</p>
        <p>Category</p>
        <p>Price</p>
        <p>Stock</p>
        <p className="text-center">Action</p>
      </div>

      {/* Product List */}
      {list.map((item) => {
        const imgs = Array.isArray(item.images) ? item.images : [];
        return (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr] border py-2 px-3 items-center text-sm"
          >
            <img
              src={imgs[0]}
              alt={item.name}
              className="w-14 h-16 object-cover rounded"
            />
            <p className="font-medium">{item.name}</p>
            <p>{item.category}</p>
            <p className="font-semibold">
              {currency}
              {item.price}
            </p>
            <p>{item.inStock > 0 ? "In Stock" : "Out of Stock"}</p>

            <div className="flex gap-3 justify-end md:justify-center">
              <button
                onClick={() => handleEditClick(item)}
                className="text-blue-500 text-lg"
              >
                ✏️
              </button>
              <button
                onClick={() => removeProduct(item.id)}
                className="text-red-500 text-xl"
              >
                ×
              </button>
            </div>
          </div>
        );
      })}

      {/* Edit Modal */}
      {showModal && editProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleUpdate}
            className="bg-white p-6 rounded-xl shadow-xl w-full max-w-2xl"
          >
            <h2 className="text-xl font-bold mb-4 text-center">Edit Product</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className="border p-2 rounded"
                placeholder="Product Name"
                value={editProduct.name}
                onChange={(e) =>
                  setEditProduct({ ...editProduct, name: e.target.value })
                }
              />

              <input
                type="number"
                className="border p-2 rounded"
                placeholder="Price"
                value={editProduct.price}
                onChange={(e) =>
                  setEditProduct({ ...editProduct, price: e.target.value })
                }
              />

              <input
                className="border p-2 rounded"
                placeholder="Category"
                value={editProduct.category}
                onChange={(e) =>
                  setEditProduct({ ...editProduct, category: e.target.value })
                }
              />

              <input
                className="border p-2 rounded"
                placeholder="Sub Category"
                value={editProduct.subCategory}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    subCategory: e.target.value,
                  })
                }
              />

              <input
                className="border p-2 rounded"
                placeholder="Brand"
                value={editProduct.brand}
                onChange={(e) =>
                  setEditProduct({ ...editProduct, brand: e.target.value })
                }
              />

              <select
                className="border p-2 rounded"
                value={editProduct.gender}
                onChange={(e) =>
                  setEditProduct({ ...editProduct, gender: e.target.value })
                }
              >
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
              </select>

              <textarea
                className="border p-2 rounded col-span-2"
                placeholder="Description"
                value={editProduct.description}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    description: e.target.value,
                  })
                }
              />
            </div>

            {/* Sizes */}
            <div className="mt-4">
              <p className="font-semibold mb-2">Sizes</p>
              <div className="flex flex-wrap gap-3">
                {SIZES.map((size) => (
                  <label key={size} className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={editProduct.sizes.includes(size)}
                      onChange={() => {
                        const updated = editProduct.sizes.includes(size)
                          ? editProduct.sizes.filter((s) => s !== size)
                          : [...editProduct.sizes, size];
                        setEditProduct({ ...editProduct, sizes: updated });
                      }}
                    />
                    {size}
                  </label>
                ))}
              </div>
            </div>

            {/* Images */}
            <div className="mt-4">
              <p className="font-semibold mb-1">Images (comma separated)</p>
              <input
                className="border p-2 rounded w-full"
                value={editProduct.images.join(",")}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    images: e.target.value.split(","),
                  })
                }
              />
            </div>

            {/* Toggles */}
            <div className="flex gap-6 mt-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editProduct.bestseller}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      bestseller: e.target.checked,
                    })
                  }
                />
                Bestseller
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!editProduct.inStock}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      inStock: e.target.checked,
                    })
                  }
                />
                {editProduct.inStock > 0 ? "In Stock" : "Out of Stock"}
              </label>
            </div>

            <div className="flex gap-3 justify-center mt-6">
              <button className="bg-black text-white px-5 py-2 rounded">
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="bg-[#E6C744] px-5 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default List;
