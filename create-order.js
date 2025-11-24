// create-order.js
import Razorpay from "razorpay";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { name, email, phone, interest, amount } = req.body;

    try {
        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const order = await razorpay.orders.create({
            amount: amount * 100, // Convert ₹ to paise
            currency: "INR",
            receipt: "receipt_" + Date.now(),
            notes: { name, email, phone, interest }
        });

        return res.status(200).json({
            success: true,
            orderId: order.id
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Order creation failed",
            error: error.message
        });
    }
}
