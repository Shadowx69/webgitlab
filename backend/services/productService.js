import Product from '../models/Product.js';

class ProductService {
  async getProducts(filters) {
    const { search, category, minPrice, maxPrice } = filters;
    const query = {};

    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category.trim() !== '') {
      query.category = category;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined && minPrice >= 0) {
        query.price.$gte = minPrice;
      }
      if (maxPrice !== undefined && maxPrice >= 0) {
        query.price.$lte = maxPrice;
      }
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return products;
  }

  async getProductById(id) {
    const product = await Product.findById(id);
    return product;
  }

  async createProduct(data) {
    const product = await Product.create(data);
    return product;
  }

  async updateProduct(id, data) {
    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    return product;
  }

  async deleteProduct(id) {
    const result = await Product.findByIdAndDelete(id);
    return !!result;
  }
}

export default new ProductService();
