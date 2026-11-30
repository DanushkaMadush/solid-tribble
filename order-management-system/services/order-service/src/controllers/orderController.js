const orderService = require("../services/orderService");

const createOrder = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.body);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    const isIntegrationError = error.message.includes(
      "communicate with Product Service",
    );

    res.status(isIntegrationError ? 503 : 400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllOrders = (req, res) => {
  const orders = orderService.getAllOrders();

  res.status(200).json({
    success: true,
    data: orders,
  });
};

const getOrderById = (req, res) => {
  const order = orderService.getOrderById(req.params.id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  res.status(200).json({
    success: true,
    data: order,
  });
};

const updateOrderStatus = (req, res) => {
  try {
    const order = orderService.updateOrderStatus(
      req.params.id,
      req.body.status,
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
