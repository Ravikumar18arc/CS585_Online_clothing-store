import { db } from "../config/db.js";

// Add product
const addProduct = async (req, res) => {
  try {
    const {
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
    } = req.body;

    if (!name || !description || !price || !category || !gender) {
      return res.json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const [result] = await db.execute(
      `INSERT INTO products 
      (name, description, price, category, subCategory, sizes,brand, gender, images, bestseller, inStock) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        description,
        price,
        category,
        subCategory || null,
        JSON.stringify(sizes || []),
        brand || null,
        gender,
        JSON.stringify(images || []),
        bestseller ? 1 : 0,
        inStock ? 1 : 0,
      ]
    );

    return res.json({
      success: true,
      message: "Product added successfully",
      productId: result.insertId,
    });
  } catch (error) {
    console.log("Add Product Error:", error);
    return res.json({ success: false, message: error.message });
  }
};

// get Products list
const productsLists = async (req, res) => {
  try {
    const [products] = await db.execute("SELECT * FROM products");
    res.json({ success: true, products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.json({ success: false, message: error.message });
  }
};

// Remove Product
const removeProduct = async (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res
      .status(400)
      .json({ success: false, message: "Product ID is required" });
  }

  try {
    const deleteQuery = "DELETE FROM products WHERE id = ?";
    const [result] = await db.execute(deleteQuery, [id]);

    if (result.affectedRows === 0) {
      return res.json({
        success: false,
        message: "Product not found or already removed",
      });
    }

    return res.json({ success: true, message: "Product removed successfully" });
  } catch (error) {
    console.error("Remove Product Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get single product
const singleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const product = rows[0];

    // Guarantee proper types
    product.sizes = Array.isArray(product.sizes) ? product.sizes : [];
    product.images = Array.isArray(product.images) ? product.images : [];

    res.json({ success: true, product });
  } catch (error) {
    console.error("Get Product Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Product
const updateProduct = async (req, res) => {
  try {
    const {
      id,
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
    } = req.body;

    const [result] = await db.query(
      `UPDATE products 
       SET 
         name = ?, 
         description = ?, 
         price = ?, 
         category = ?, 
         subCategory = ?, 
         sizes = ?,
         brand = ?, 
         gender = ?, 
         images = ?, 
         bestseller = ?, 
         inStock = ?
       WHERE id = ?`,
      [
        name,
        description,
        price,
        category,
        subCategory,
        JSON.stringify(sizes),
        brand,
        gender,
        JSON.stringify(images),
        bestseller,
        inStock,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found or no changes made",
      });
    }

    res.json({ success: true, message: "Product updated successfully" });
  } catch (error) {
    console.error("Update Product Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export {
  addProduct,
  productsLists,
  removeProduct,
  singleProduct,
  updateProduct,
};
