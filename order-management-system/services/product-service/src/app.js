const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routers/productRoutes");
const pool = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "product-service",
        status: "healthy"
    });
});

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 3001;

const startServer = async () => {
    try {
        await pool.query("SELECT 1");

        console.log("PostgreSQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Product Service running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to PostgreSQL:", error.message);
        process.exit(1);
    }
};

startServer();