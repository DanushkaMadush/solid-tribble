const axios = require("axios");

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL;

const getProductById = async (productId) => {
  try {
    const response = await axios.get(
      `${PRODUCT_SERVICE_URL}/api/products/${productId}`,
      {
        timeout: 3000,
      },
    );

    return response.data.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return null;
    }

    throw new Error("Unable to communicate with Product Service");
  }
};

module.exports = {
  getProductById,
};
