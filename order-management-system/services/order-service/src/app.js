const express = require("express");
const cors = require("cors");
require("dotenv").config();

const orderRoutes = require("./routers/orderRoutes");
const pool = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "order-service",
        status: "healthy"
    });
});

app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 3002;

const startServer = async () => {

    try {

        await pool.query("SELECT 1");

        console.log("Order PostgreSQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Order Service running on port ${PORT}`);
        });

    } catch (error) {

        console.error(
            "Order database connection failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();