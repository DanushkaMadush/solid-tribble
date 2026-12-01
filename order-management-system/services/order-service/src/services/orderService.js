const orders = require("../data/orderStore");
const productClient = require("../integrations/productClient");
const notificationClient = require("../integrations/notificationClient");

const createOrder = async (orderData) => {
  const { items } = orderData;

  // Validate request
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("At least one order item is required");
  }

  // Validate item quantities and product IDs
  for (const item of items) {
    if (
      !Number.isInteger(Number(item.productId)) ||
      Number(item.productId) <= 0
    ) {
      throw new Error("Invalid product ID");
    }

    if (
      !Number.isInteger(Number(item.quantity)) ||
      Number(item.quantity) <= 0
    ) {
      throw new Error("Quantity must be greater than zero");
    }
  }

  // Prevent duplicate product IDs in one order
  const productIds = items.map((item) => Number(item.productId));

  if (new Set(productIds).size !== productIds.length) {
    throw new Error("Duplicate products are not allowed");
  }

  // Retrieve and validate product information
  const orderItems = [];

  for (const item of items) {
    const product = await productClient.getProductById(item.productId);

    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }

    if (product.stock < Number(item.quantity)) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }

    orderItems.push({
      productId: product.id,
      productName: product.name,
      quantity: Number(item.quantity),
      unitPrice: product.price,
      subtotal: product.price * Number(item.quantity),
    });
  }

  // Calculate order total
  const totalAmount = orderItems.reduce(
    (total, item) => total + item.subtotal,
    0,
  );

  // Create order
  const newOrder = {
    id: orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1,

    items: orderItems,

    totalAmount,

    status: "PENDING",

    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);

  // Send notification after successfully creating the order
  try {
    await notificationClient.sendOrderCreatedNotification(newOrder);
  } catch (error) {
    // Do not fail the order creation if notification fails.
    console.error(error.message);
  }

  return newOrder;
};

const getAllOrders = () => {
  return orders;
};

const getOrderById = (id) => {
  return orders.find((o) => o.id === Number(id));
};

const updateOrderStatus = (id, status) => {
  const order = getOrderById(id);

  if (!order) {
    return null;
  }

  const allowedStatuses = [
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid order status");
  }

  order.status = status;

  return order;
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};
