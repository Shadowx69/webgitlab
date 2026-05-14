import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    name: 'MacBook Pro 16"',
    description: 'Apple M3 Max chip with 16-core CPU and 40-core GPU. 48GB unified memory, 1TB SSD storage. Liquid Retina XDR display.',
    price: 3499,
    category: 'Electronics',
    brand: 'Apple',
    stock: 15,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800'
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling wireless headphones with premium sound quality and up to 30 hours battery life.',
    price: 399,
    category: 'Electronics',
    brand: 'Sony',
    stock: 42,
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800'
  },
  {
    name: 'iPhone 15 Pro',
    description: 'Titanium design with A17 Pro chip. 6.1-inch Super Retina XDR display. Advanced camera system with 48MP main camera.',
    price: 999,
    category: 'Electronics',
    brand: 'Apple',
    stock: 28,
    imageUrl: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800'
  },
  {
    name: 'Leather Messenger Bag',
    description: 'Handcrafted full-grain leather messenger bag with brass hardware. Perfect for daily commute or travel.',
    price: 189,
    category: 'Fashion',
    brand: 'Bellroy',
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'
  },
  {
    name: 'Minimalist Watch',
    description: 'Swiss-made automatic movement with sapphire crystal. Stainless steel case with Italian leather strap.',
    price: 450,
    category: 'Fashion',
    brand: 'Nordgreen',
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
  },
  {
    name: 'Wool Overcoat',
    description: 'Premium Italian wool blend overcoat with classic tailoring. Fully lined with interior pockets.',
    price: 320,
    category: 'Fashion',
    brand: 'Everlane',
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800'
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Mesh back office chair with lumbar support and adjustable armrests. Breathable design for all-day comfort.',
    price: 549,
    category: 'Furniture',
    brand: 'Herman Miller',
    stock: 6,
    imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800'
  },
  {
    name: 'Standing Desk',
    description: 'Electric height-adjustable standing desk with memory presets. Solid wood top with steel frame.',
    price: 799,
    category: 'Furniture',
    brand: 'Uplift',
    stock: 10,
    imageUrl: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=800'
  },
  {
    name: 'Bookshelf',
    description: 'Mid-century modern bookshelf in walnut finish. Five spacious shelves with clean lines and tapered legs.',
    price: 425,
    category: 'Furniture',
    brand: 'West Elm',
    stock: 7,
    imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800'
  },
  {
    name: 'Wireless Keyboard',
    description: 'Mechanical keyboard with low-profile switches. Bluetooth connectivity and rechargeable battery.',
    price: 129,
    category: 'Electronics',
    brand: 'Logitech',
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Product.deleteMany({});
    console.log('Existing products deleted');

    await Product.insertMany(products);
    console.log('10 sample products inserted');

    await mongoose.disconnect();
    console.log('Database disconnected');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedProducts();
