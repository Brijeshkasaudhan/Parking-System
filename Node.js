const express = require("express");
const Razorpay = require("razorpay");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const razorpay = new Razorpay({
    key_id: "rzp_test_zT7UT7nOeMHkD1",
    key_secret: "3wXsn4Rnq4J8cPbRVqrIRNtn",
});

app.post("/create-order", async (req, res) => {
    const { amount, currency } = req.body; // Amount in smallest unit (e.g., paise for INR)
    const options = {
        amount: amount, // e.g., 50000 for ₹500
        currency: currency || "INR",
        receipt: "receipt_id",
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        res.status(500).send("Error creating payment order.");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
