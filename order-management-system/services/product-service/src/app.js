const express = require("express");
const cors = require("cors");
require("dotenv").config();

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

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});