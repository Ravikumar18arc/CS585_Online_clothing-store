import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "clothing_user",
  password: "Store@123",
  database: "online_clothing_store",
});

console.log("MySQL Database Connected...");
