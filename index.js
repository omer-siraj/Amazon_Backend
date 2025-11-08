const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the Stripe API",
    });
});

app.post("/payment/create", async (req, res) => {
    const total = parseInt(req.query.total); // Parse the total to a number
    if (total > 0) {
        try {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: total, // Amount in cents
                currency: "usd",
            });

            res.status(201).json({
                clientSecret: paymentIntent.client_secret,
            });
        } catch (error) {
            console.error("Stripe Error:", error); // Log the actual Stripe error
            res.status(500).json({ error: "Internal Server Error" });
        }
    }
});

app.listen(3000, (err) => {
    if (err) throw err;
    console.log("Server is running on port 3000, http://localhost:3000");
});