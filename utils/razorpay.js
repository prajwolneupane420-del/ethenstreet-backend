import Razorpay from "razorpay";
import dotenv from "dotenv";

// 🔥 FORCE LOAD ENV HERE
dotenv.config();

console.log("KEY:", process.env.RAZORPAY_KEY_ID); // debug

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});