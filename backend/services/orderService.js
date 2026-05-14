import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

class OrderService {
  async createOrder(data) {
    const { userId, items, shippingAddress } = data;

    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const enrichedItems = [];
    let calculatedTotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        throw new Error(`Product ${item.product} not found`);
      }

      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      const itemTotal = product.price * item.quantity;
      calculatedTotal += itemTotal;

      enrichedItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });

      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      user: userId,
      items: enrichedItems,
      shippingAddress,
      totalPrice: calculatedTotal,
      status: 'pending',
      isPaid: false
    });

    return order;
  }

  async getUserOrders(userId) {
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    return orders;
  }

  async getOrderById(orderId, userId) {
    const order = await Order.findOne({ _id: orderId, user: userId });
    return order;
  }

  async getAllOrders() {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return orders;
  }

  async updateOrderStatus(orderId, status) {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true, runValidators: true }
    );
    return order;
  }
}

export default new OrderService();
