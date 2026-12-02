const express = require("express");

const axios = require("axios");

const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors({

    origin: process.env.CLIENT_URL

}));

app.use(express.json());

// Check whether server is running

app.get("/", (req, res) => {

    res.send("B.I.T.S. Payment Server is running!");

});

// Product prices in pesewas

const products = {

    tshirt: 15000,

    hoodie: 35000,

    cap: 10000

};

// Initialize Paystack payment

app.post("/initialize-payment", async (req, res) => {

    try {

        const { email, items } = req.body;

        if (!email ||  !Array.isArray(items) || items.length === 0) {

            return res.status(400).json({

                message: "Valid email and products are required."

            });

        }

        let total = 0;

        for (const item of items) {

            const price = products[item.id];

            if (

                !price ||

                !Number.isInteger(item.quantity) ||

                item.quantity < 1 ||

                item.quantity > 20

            ) {

                return res.status(400).json({

                    message: "Invalid product or quantity."

                });

            }

            total += price * item.quantity;

        }

        const response = await axios.post(

            "https://api.paystack.co/transaction/initialize",

            {

                email: email,

                amount: total,

                currency: "GHS",

                callback_url: process.env.CALLBACK_URL

            },

            {

                headers: {

                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,

                    "Content-Type": "application/json"

                }

            }

        );

        res.json(response.data.data);

    } catch (error) {

        console.error(

            "Payment error:",

            error.response?.data || error.message

        );

        res.status(500).json({

            message: "Unable to initialize payment."

        });

    }

});

// Verify payment

app.get("/verify-payment/:reference", async (req, res) => {

    try {

        const response = await axios.get(

            `https://api.paystack.co/transaction/verify/${encodeURIComponent(req.params.reference)}`

            {

                headers: {

                    Authorization: Bearer ${process.env.PAYSTACK_SECRET_KEY}

                }

            }

        );

        const payment = response.data.data;

        if (payment.status !== "success" || payment.currency !== "GHS") {

            return res.status(400).json({

                message: "Payment has not been successfully verified."

            });

        }

        res.json(payment);

    } catch (error) {

        console.error("Verification error:", error.message);

        res.status(500).json({

            message: "Payment verification failed."

        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`B.I.T.S. server running on port ${PORT}`);

});
