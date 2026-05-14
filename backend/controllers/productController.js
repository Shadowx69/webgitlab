import productService from '../services/productService.js';

export const getProducts = async (req, res) => {
  const { search, category, minPrice, maxPrice } = req.query;
  
  const filters = {
    search,
    category,
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined
  };

  const products = await productService.getProducts(filters);
  res.status(200).json(products);
};

export const getProductById = async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json(product);
};

export const createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json(product);
};

export const deleteProduct = async (req, res) => {
  const deleted = await productService.deleteProduct(req.params.id);
  
  if (!deleted) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json({ message: 'Product deleted successfully' });
};
