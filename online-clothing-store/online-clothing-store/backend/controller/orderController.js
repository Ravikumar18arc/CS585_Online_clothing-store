import { db } from "../config/db.js";
import Stripe from "stripe";
// import { sendAdminNotification } from "../utils/mail.js";

//Stripe gateway initialization
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const DELIVERY_CHARGE = 5;
const CURRENCY = "usd";

// // placing order using COD
// export const placeOrder = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;

//     const [result] = await db.query(
//       `INSERT INTO orders (user_id, items, amount, address, payment_method, payment) VALUES (?, ?, ?, ?, 'COD', false)`,
//       [userId, JSON.stringify(items), amount, JSON.stringify(address)]
//     );

//     const orderId = result.insertId;

//     for (const item of items) {
//       await db.query("UPDATE books SET stock = stock - ? WHERE id = ?", [
//         item.quantity,
//         item.id,
//       ]);
//     }

//     await db.query(`UPDATE users SET cart_data = NULL WHERE id = ?`, [userId]);

//     // // ✅ Send email to admin
//     // await sendAdminNotification({
//     //   id: orderId,
//     //   address,
//     //   amount,
//     //   items,
//     //   payment_method: "COD",
//     // });

//     res.json({ success: true, message: "Order Placed" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// // Place Order Online (Stripe)
// export const placeOrderStripe = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;
//     const { origin } = req.headers;

//     const [result] = await db.query(
//       `INSERT INTO orders (user_id, items, amount, address, payment_method, payment) VALUES (?, ?, ?, ?, 'Stripe', false)`,
//       [userId, JSON.stringify(items), amount, JSON.stringify(address)]
//     );
//     // Reduce stock for each item
//     for (const item of items) {
//       await db.query("UPDATE books SET stock = stock - ? WHERE id = ?", [
//         item.quantity,
//         item.id,
//       ]);
//     }
//     const orderId = result.insertId;
//     const line_items = items.map((item) => ({
//       price_data: {
//         currency: CURRENCY,
//         product_data: { name: item.title }, // <-- use title
//         unit_amount: Math.round(parseFloat(item.price) * 100), // ensure price is a number
//       },
//       quantity: item.quantity,
//     }));
//     line_items.push({
//       price_data: {
//         currency: CURRENCY,
//         product_data: { name: "Delivery Charges" },
//         unit_amount: DELIVERY_CHARGE * 100,
//       },
//       quantity: 1,
//     });

//     const session = await stripe.checkout.sessions.create({
//       success_url: `${origin}/verify?success=true&orderId=${orderId}`,
//       cancel_url: `${origin}/verify?success=false&orderId=${orderId}`,
//       line_items,
//       mode: "payment",
//     });

//     res.json({ success: true, session_url: session.url });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// // Verify Stripe
// export const verifyStripe = async (req, res) => {
//   const { orderId, success, userId } = req.body;
//   try {
//     if (success === "true") {
//       await db.query(`UPDATE orders SET payment = true WHERE id = ?`, [
//         orderId,
//       ]);
//       await db.query(`UPDATE users SET cart_data = NULL WHERE id = ?`, [
//         userId,
//       ]);

//       // Fetch order data for email
//       try {
//         const [[order]] = await db.query(`SELECT * FROM orders WHERE id = ?`, [
//           orderId,
//         ]);
//         let items = order.items;
//         let address = order.address;
//         if (typeof items === "string") {
//           items = JSON.parse(items);
//         }
//         if (typeof address === "string") {
//           address = JSON.parse(address);
//         }
//         // await sendAdminNotification({
//         //   id: order.id,
//         //   address,
//         //   amount: order.amount,
//         //   items,
//         //   payment_method: "Stripe",
//         // });
//       } catch (mailErr) {
//         console.error("❌ Failed to send admin email:", mailErr);
//       }

//       res.json({ success: true });
//     } else {
//       await db.query(`DELETE FROM orders WHERE id = ?`, [orderId]);
//       res.json({ success: false });
//     }
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// COD Order
export const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    // Insert into orders table
    const [result] = await db.query(
      `INSERT INTO orders (user_id, items, amount, address, payment_method, payment) 
       VALUES (?, ?, ?, ?, 'COD', false)`,
      [userId, JSON.stringify(items), amount, JSON.stringify(address)]
    );

    const orderId = result.insertId;

    // Reduce stock
    for (const item of items) {
      await db.query("UPDATE products SET inStock = inStock - ? WHERE id = ?", [
        item.quantity,
        item.id,
      ]);
    }

    // Clear user cart
    await db.query(`DELETE FROM cart_items WHERE user_id = ?`, [userId]);

    res.json({ success: true, message: "Order placed successfully!", orderId });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Stripe Payment
export const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const [result] = await db.query(
      `INSERT INTO orders (user_id, items, amount, address, payment_method, payment) 
       VALUES (?, ?, ?, ?, 'Stripe', false)`,
      [userId, JSON.stringify(items), amount, JSON.stringify(address)]
    );

    const orderId = result.insertId;

    // Reduce stock
    for (const item of items) {
      await db.query("UPDATE products SET inStock = inStock - ? WHERE id = ?", [
        item.quantity,
        item.id,
      ]);
    }

    // Stripe checkout session
    const line_items = items.map((item) => ({
      price_data: {
        currency: CURRENCY,
        product_data: {
          name: `${item.name} (${item.size})`,
        },
        unit_amount: Math.round(parseFloat(item.price) * 100),
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: CURRENCY,
        product_data: { name: "Delivery Charges" },
        unit_amount: DELIVERY_CHARGE * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${orderId}`,
      cancel_url: `${origin}/verify?success=false&orderId=${orderId}`,
      line_items,
      mode: "payment",
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Stripe Verification
export const verifyStripe = async (req, res) => {
  const { orderId, success, userId } = req.body;
  try {
    if (success === "true") {
      await db.query(`UPDATE orders SET payment = true WHERE id = ?`, [
        orderId,
      ]);
      await db.query(`DELETE FROM cart_items WHERE user_id = ?`, [userId]);
      res.json({ success: true });
    } else {
      await db.query(`DELETE FROM orders WHERE id = ?`, [orderId]);
      res.json({ success: false });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// User Orders
// export const userOrders = async (req, res) => {
//   try {
//     const { userId } = req.body;
//     const [orders] = await db.query(`SELECT * FROM orders WHERE user_id = ?`, [
//       userId,
//     ]);
//     res.json({ success: true, orders });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

export const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    // Fetch all user orders
    const [orders] = await db.query(
      `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
      [userId]
    );

    // Enrich items with image URLs
    for (const order of orders) {
      let items =
        typeof order.items === "string" ? JSON.parse(order.items) : order.items;

      // For each item, fetch product images
      for (const item of items) {
        const [productRows] = await db.query(
          `SELECT images FROM products WHERE id = ?`,
          [item.id]
        );

        if (productRows.length > 0) {
          try {
            const productImages = JSON.parse(productRows[0].images);
            item.image = Array.isArray(productImages)
              ? productImages[0]
              : productImages; // first image if array
          } catch {
            item.image = productRows[0].images; // fallback if not JSON
          }
        } else {
          item.image = null;
        }
      }

      order.items = items;
    }

    res.json({ success: true, orders });
  } catch (error) {
    console.error("getUserOrders error:", error);
    res.json({ success: false, message: error.message });
  }
};

// all orders data for Admin Panel
export const allOrders = async (req, res) => {
  try {
    const [orders] = await db.query("SELECT * FROM orders ORDER BY id DESC");

    for (let order of orders) {
      const items = Array.isArray(order.items) ? order.items : [];

      const updatedItems = [];

      for (let item of items) {
        const productId = item.product_id || item.id; // fallback

        const [rows] = await db.query(
          "SELECT id, name, price, images FROM products WHERE id = ?",
          [productId]
        );

        if (rows.length > 0) {
          const product = rows[0];

          updatedItems.push({
            ...item,
            id: product.id,
            name: product.name,
            price: product.price,
            image:
              Array.isArray(product.images) && product.images.length > 0
                ? product.images[0]
                : null,
          });
        } else {
          updatedItems.push({
            ...item,
            image: null,
          });
        }
      }

      order.items = updatedItems;
    }

    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// update status from Admin Panel
export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (status === "Delivered") {
      await db.query(
        "UPDATE orders SET status = ?, payment = true WHERE id = ?",
        [status, orderId]
      );
    } else {
      await db.query("UPDATE orders SET status = ? WHERE id = ?", [
        status,
        orderId,
      ]);
    }
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
