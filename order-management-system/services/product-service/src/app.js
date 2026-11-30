const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routers/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "product-service",
        status: "healthy"
    });
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});