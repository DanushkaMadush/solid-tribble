const express = require("express");
const cors = require("cors");
require("dotenv").config();

const orderRoutes = require("./routers/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "product-service",
        status: "healthy"
    });
});

app.use("/api/orders", orderRoutes);

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});