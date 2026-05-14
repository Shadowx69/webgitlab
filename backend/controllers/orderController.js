import orderService from '../services/orderService.js';

export const createOrder = async (req, res) => {
  const { items, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error('Order must contain at least one item');
  }

  if (!shippingAddress) {
    res.status(400);
    throw new Error('Shipping address is required');
  }

  const order = await orderService.createOrder({
    userId: req.user.id,
    items,
    shippingAddress
  });

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await orderService.getUserOrders(req.user.id);
  res.status(200).json(orders);
};

export const getOrderById = async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, req.user.id);
  
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.status(200).json(order);
};

export const getAllOrders = async (req, res) => {
  const orders = await orderService.getAllOrders();
  res.status(200).json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    res.status(400);
    throw new Error('Status is required');
  }

  const order = await orderService.updateOrderStatus(req.params.id, status);
  
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.status(200).json(order);
};
