import { db } from "../config/db.js";

// Add product to user's cart
const addToCart = async (req, res) => {
  try {
    const { userId, productId, size, quantity = 1 } = req.body;

    if (!size) {
      return res.json({ success: false, message: "Size is required" });
    }

    // Check product exists and stock
    const [products] = await db.execute(
      "SELECT inStock FROM products WHERE id = ?",
      [productId]
    );
    if (products.length === 0)
      return res.json({ success: false, message: "Product not found" });

    const inStock = products[0].inStock;
    if (!inStock)
      return res.json({ success: false, message: "Product is out of stock" });

    // Check if product (same size) already in cart
    const [cartRows] = await db.execute(
      "SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND size = ?",
      [userId, productId, size]
    );

    const currentQty = cartRows.length > 0 ? cartRows[0].quantity : 0;
    const newQty = currentQty + quantity;

    if (newQty > 10) {
      return res.json({
        success: false,
        message: "You can only add up to 10 of this item per size.",
      });
    }

    // Insert or update cart row
    if (cartRows.length === 0) {
      await db.execute(
        "INSERT INTO cart_items (user_id, product_id, size, quantity) VALUES (?, ?, ?, ?)",
        [userId, productId, size, quantity]
      );
    } else {
      await db.execute(
        "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ? AND size = ?",
        [newQty, userId, productId, size]
      );
    }

    res.json({ success: true, message: "Added to cart successfully" });
  } catch (error) {
    console.error("Add to Cart Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// Update product quantity
const updateCart = async (req, res) => {
  try {
    const { userId, productId, size, quantity } = req.body;

    if (!size) return res.json({ success: false, message: "Size is required" });

    if (quantity <= 0) {
      // Delete item if quantity goes to 0
      await db.execute(
        "DELETE FROM cart_items WHERE user_id = ? AND product_id = ? AND size = ?",
        [userId, productId, size]
      );
      return res.json({ success: true, message: "Item removed from cart" });
    }

    // Update specific size-based cart entry
    await db.execute(
      "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ? AND size = ?",
      [quantity, userId, productId, size]
    );

    res.json({ success: true, message: "Cart updated successfully" });
  } catch (error) {
    console.error("Update Cart Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// Get user's cart
// const getUserCart = async (req, res) => {
//   try {
//     const { userId } = req.body;

//     const [cart] = await db.execute(
//       `SELECT c.product_id,c.size, c.quantity, p.name, p.price, p.images, p.inStock
//        FROM cart_items c
//        JOIN products p ON c.product_id = p.id
//        WHERE c.user_id = ?`,
//       [userId]
//     );

//     res.json({ success: true, cart });
//   } catch (error) {
//     console.error(error);
//     res.json({ success: false, message: error.message });
//   }
// };
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const [cart] = await db.execute(
      `SELECT 
         c.product_id,
         c.size,
         c.quantity,
         p.name,
         p.price,
         p.images
       FROM cart_items c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?
        ORDER BY c.added_at ASC`,
      [userId]
    );

    // Ensure images are properly parsed to JSON array
    const formattedCart = cart.map((item) => {
      let images = [];
      try {
        images =
          typeof item.images === "string"
            ? JSON.parse(item.images)
            : item.images;
      } catch {
        if (typeof item.images === "string" && item.images.includes(",")) {
          images = item.images.split(",").map((img) => img.trim());
        } else if (item.images) {
          images = [item.images];
        }
      }

      return { ...item, images };
    });

    res.json({ success: true, cart: formattedCart });
  } catch (error) {
    console.error("Error in getUserCart:", error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
