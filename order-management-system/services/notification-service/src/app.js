const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/database");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "notification-service",
        status: "healthy"
    });
});

app.use("/api/notifications", notificationRoutes);

const PORT = process.env.PORT || 3003;

const startServer = async () => {
    try {
        await pool.query("SELECT 1");

        console.log("Notification database connected successfully.");

        app.listen(PORT, () => {
            console.log(`Notification Service running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to Notification database:", error);
        process.exit(1);
    }
};

startServer();