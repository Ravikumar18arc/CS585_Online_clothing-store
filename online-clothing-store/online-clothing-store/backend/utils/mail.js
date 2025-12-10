// // utils/mail.js
// import nodemailer from "nodemailer";

// export const sendAdminNotification = async (order) => {
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: "mdnabeelahemad539@gmail.com", // your email (from .env)
//       pass: process.env.ADMIN_PASS, // app password (NOT your actual Gmail password)
//     },
//   });

//   const mailOptions = {
//     from: `"Online Bookstore" <${process.env.ADMIN_EMAIL}>`,
//     to: process.env.ADMIN_EMAIL, // Send to yourself (admin)
//     subject: `🛒 New Order Placed (Order ID: ${order.id})`,
//     html: `
//       <h3>New Order Details:</h3>
//       <p><strong>User:</strong> ${order.address.firstname} ${
//       order.address.lastName
//     }</p>
//       <p><strong>Email:</strong> ${order.address.email}</p>
//       <p><strong>Amount:</strong> ₹${order.amount}</p>
//       <p><strong>Payment:</strong> ${order.payment_method}</p>
//       <p><strong>Items:</strong></p>
//       <ul>
//         ${order.items
//           .map(
//             (item) =>
//               `<li>${item.title} (${item.condition}) x${item.quantity}</li>`
//           )
//           .join("")}
//       </ul>
//     `,
//   };

//   await transporter.sendMail(mailOptions);
// };
import nodemailer from "nodemailer";

export const sendAdminNotification = async (order) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "mdnabeelahemad539@gmail.com", // Comes from .env
      pass: "zept uayu gktx cerk", // App password
    },
  });

  //   const mailOptions = {
  //     from: `"Online Bookstore" <${process.env.ADMIN_PASSWORD}>`,
  //     to: process.env.ADMIN_EMAIL, // Admin receives this
  //     subject: `🛒 New Order Placed (Order ID: ${order.id})`,
  //     html: `
  //       <h3>New Order Details:</h3>
  //       <p><strong>User:</strong> ${order.address.firstname} ${
  //       order.address.lastName
  //     }</p>
  //       <p><strong>Email:</strong> ${order.address.email}</p>
  //       <p><strong>Amount:</strong> ₹${order.amount}</p>
  //       <p><strong>Payment Method:</strong> ${order.payment_method}</p>
  //       <p><strong>Items:</strong></p>
  //       <ul>
  //         ${order.items
  //           .map(
  //             (item) =>
  //               `<li><strong>${item.title}</strong> (${item.condition}) x ${item.quantity}</li>`
  //           )
  //           .join("")}
  //       </ul>
  //     `,
  //   };

  // const mailOptions = {
  //   // from: `"Online Bookstore" <${process.env.ADMIN_EMAIL}>`,
  //   // to: process.env.ADMIN_EMAIL,
  //   // subject: `🛒 New Order Placed (Order ID: ${order.id})`,
  //   from: `"Online Bookstore" <${process.env.ADMIN_EMAIL}>`,
  //   to: order.address.email, //  based on the user's email in the order
  //   subject: `Order Confirmed! (Order ID: ${order.id})`,
  //   html: `
  //     <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border:1px solid #eee; border-radius:8px; overflow:hidden;">
  //       <div style="background: #1a237e; color: #fff; padding: 24px 32px;">
  //         <h1 style="margin:0; font-size: 2rem;">Online Bookstore</h1>
  //         <p style="margin:0; font-size: 1.1rem;">New Order Notification</p>
  //       </div>
  //       <div style="padding: 24px 32px; background: #fafafa;">
  //         <h2 style="color: #1a237e;">Order Summary</h2>
  //         <table style="width:100%; border-collapse:collapse; margin-bottom: 16px;">
  //           <tr>
  //             <td style="padding: 8px 0;"><strong>Order ID:</strong></td>
  //             <td style="padding: 8px 0;">${order.id}</td>
  //           </tr>
  //           <tr>
  //             <td style="padding: 8px 0;"><strong>Customer:</strong></td>
  //             <td style="padding: 8px 0;">${order.address.firstname} ${
  //     order.address.lastName
  //   }</td>
  //           </tr>
  //           <tr>
  //             <td style="padding: 8px 0;"><strong>Email:</strong></td>
  //             <td style="padding: 8px 0;">${order.address.email}</td>
  //           </tr>
  //           <tr>
  //             <td style="padding: 8px 0;"><strong>Payment Method:</strong></td>
  //             <td style="padding: 8px 0;">${order.payment_method}</td>
  //           </tr>
  //           <tr>
  //             <td style="padding: 8px 0;"><strong>Amount:</strong></td>
  //             <td style="padding: 8px 0;">₹${order.amount}</td>
  //           </tr>
  //         </table>
  //         <h3 style="color: #3949ab;">Shipping Address</h3>
  //         <p style="margin: 0 0 16px 0;">
  //           ${order.address.street ? order.address.street + ",<br/>" : ""}
  //           ${order.address.city ? order.address.city : ""}${
  //     order.address.state ? ", " + order.address.state : ""
  //   }${order.address.zipcode ? " - " + order.address.zipcode : ""}<br/>
  //           ${order.address.country ? order.address.country : ""}
  //         </p>
  //         <h3 style="color: #3949ab;">Ordered Items</h3>
  //         <table style="width:100%; border:1px solid #ddd; border-collapse:collapse;">
  //           <thead>
  //             <tr style="background:#e8eaf6;">
  //               <th style="padding:8px; border:1px solid #ddd; text-align:left;">Image</th>
  //               <th style="padding:8px; border:1px solid #ddd; text-align:left;">Title</th>
  //               <th style="padding:8px; border:1px solid #ddd; text-align:left;">Condition</th>
  //               <th style="padding:8px; border:1px solid #ddd; text-align:center;">Quantity</th>
  //             </tr>
  //           </thead>
  //           <tbody>
  //             ${order.items
  //               .map(
  //                 (item) => `
  //                   <tr>
  //                     <td style="padding:8px; border:1px solid #ddd; text-align:center;">
  //                       ${
  //                         item.cover_image
  //                           ? `<img src="${item.cover_image}" alt="${item.title}" style="width:48px; height:auto; border-radius:4px;" />`
  //                           : "-"
  //                       }
  //                     </td>
  //                     <td style="padding:8px; border:1px solid #ddd;">${
  //                       item.title
  //                     }</td>
  //                     <td style="padding:8px; border:1px solid #ddd;">${
  //                       item.condition
  //                     }</td>
  //                     <td style="padding:8px; border:1px solid #ddd; text-align:center;">${
  //                       item.quantity
  //                     }</td>
  //                   </tr>
  //                 `
  //               )
  //               .join("")}
  //           </tbody>
  //         </table>
  //         <p style="margin-top:24px; color:#333;">Please process this order promptly. Thank you for your continued dedication!</p>
  //       </div>
  //       <div style="background: #1a237e; color: #fff; text-align: center; padding: 16px;">
  //         <p style="margin:0; font-size:0.95rem;">&copy; ${new Date().getFullYear()} Online Bookstore. All rights reserved.</p>
  //         <p style="margin:0; font-size:0.95rem;">Contact: support@onlinebookstore.com</p>
  //       </div>
  //     </div>
  //   `,
  // };
  const mailOptions = {
    from: `"Online Bookstore" <${process.env.ADMIN_EMAIL}>`,
    to: order.address.email, // Send to user's email
    subject: `Order Confirmed! (Order ID: ${order.id})`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border:1px solid #eee; border-radius:8px; overflow:hidden;">
        <div style="background: #1a237e; color: #fff; padding: 24px 32px;">
          <h1 style="margin:0; font-size: 2rem;">Online Bookstore</h1>
          <p style="margin:0; font-size: 1.1rem;">Your Order is Confirmed!</p>
        </div>
        <div style="padding: 24px 32px; background: #fafafa;">
          <h2 style="color: #1a237e;">Order Summary</h2>
          <table style="width:100%; border-collapse:collapse; margin-bottom: 16px;">
            <tr>
              <td style="padding: 8px 0;"><strong>Order ID:</strong></td>
              <td style="padding: 8px 0;">${order.id}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Name:</strong></td>
              <td style="padding: 8px 0;">${order.address.firstname} ${
      order.address.lastName
    }</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Amount:</strong></td>
              <td style="padding: 8px 0;">₹${order.amount}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Payment Method:</strong></td>
              <td style="padding: 8px 0;">${order.payment_method}</td>
            </tr>
          </table>
          <h3 style="color: #3949ab;">Shipping Address</h3>
          <p style="margin: 0 0 16px 0;">
            ${order.address.street ? order.address.street + ",<br/>" : ""}
            ${order.address.city ? order.address.city : ""}${
      order.address.state ? ", " + order.address.state : ""
    }${order.address.zipcode ? " - " + order.address.zipcode : ""}<br/>
            ${order.address.country ? order.address.country : ""}
          </p>
      <h3 style="color: #3949ab;">Ordered Items</h3>
          <table style="width:100%; border:1px solid #ddd; border-collapse:collapse;">
            <thead>
              <tr style="background:#e8eaf6;">
                <th style="padding:8px; border:1px solid #ddd; text-align:left;">Image</th>
                <th style="padding:8px; border:1px solid #ddd; text-align:left;">Title</th>
                <th style="padding:8px; border:1px solid #ddd; text-align:left;">Condition</th>
                <th style="padding:8px; border:1px solid #ddd; text-align:center;">Quantity</th>
              </tr>
            </thead>
            <tbody>
              ${order.items
                .map(
                  (item) => `
                    <tr>
                      <td style="padding:8px; border:1px solid #ddd; text-align:center;">
                        ${
                          item.cover_image
                            ? `<img src="${item.cover_image}" alt="${item.title}" style="width:48px; height:auto; border-radius:4px;" />`
                            : "-"
                        }
                      </td>
                      <td style="padding:8px; border:1px solid #ddd;">${
                        item.title
                      }</td>
                      <td style="padding:8px; border:1px solid #ddd;">${
                        item.condition
                      }</td>
                      <td style="padding:8px; border:1px solid #ddd; text-align:center;">${
                        item.quantity
                      }</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
          <p style="margin-top:24px; color:#333;">Thank you for shopping with us!</p>
        </div>
        <div style="background: #1a237e; color: #fff; text-align: center; padding: 16px;">
          <p style="margin:0; font-size:0.95rem;">&copy; ${new Date().getFullYear()} Online Bookstore. All rights reserved.</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Admin notified via email");
  } catch (err) {
    console.error("❌ Failed to send admin email:", err);
  }
};
