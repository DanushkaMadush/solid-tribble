const products = require("../data/productStore");

const getAllProducts = () => {
  return products;
};

const getProductById = (id) => {
  return products.find((p) => p.id === Number(id));
};

const createProduct = (productData) => {
  const { name, description, price, stock } = productData;

  if (!name || !name.trim()) {
    throw new Error("Product name is required");
  }

  if (
    price === undefined ||
    !Number.isFinite(Number(price)) ||
    Number(price) <= 0
  ) {
    throw new Error("Price must be greater than zero");
  }

  if (
    stock === undefined ||
    !Number.isInteger(Number(stock)) ||
    Number(stock) < 0
  ) {
    throw new Error("Stock must be a non-negative integer");
  }

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name: name.trim(),
    description: description || "",
    price: Number(price),
    stock: Number(stock),
  };

  products.push(newProduct);

  return newProduct;
};

const updateProduct = (id, productData) => {
  const product = getProductById(id);

  if (!product) {
    return null;
  }

  if (productData.name !== undefined) {
    if (typeof productData.name !== "string" || !productData.name.trim()) {
      throw new Error("Product name cannot be empty");
    }
  }

  if (productData.price !== undefined) {
    if (
      !Number.isFinite(Number(productData.price)) ||
      Number(productData.price) <= 0
    ) {
      throw new Error("Price must be greater than zero");
    }
  }

  if (productData.stock !== undefined) {
    if (
      !Number.isInteger(Number(productData.stock)) ||
      Number(productData.stock) < 0
    ) {
      throw new Error("Stock must be a non-negative integer");
    }
  }

  Object.assign(product, {
    ...productData,
    name:
      productData.name !== undefined ? productData.name.trim() : product.name,
    price:
      productData.price !== undefined
        ? Number(productData.price)
        : product.price,
    stock:
      productData.stock !== undefined
        ? Number(productData.stock)
        : product.stock,
  });

  return product;
};

const deleteProduct = (id) => {
  const index = products.findIndex((p) => p.id === Number(id));

  if (index === -1) {
    return false;
  }

  products.splice(index, 1);

  return true;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
