require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Comfortable over-ear wireless headphones with noise cancellation and 20-hour battery life.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics',
    countInStock: 25,
  },
  {
    name: 'Smart Watch',
    description: 'Fitness tracking smartwatch with heart rate monitor, GPS, and 7-day battery life.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'Electronics',
    countInStock: 15,
  },
  {
    name: 'Backpack',
    description: 'Durable water-resistant backpack with laptop compartment, perfect for travel or daily use.',
    price: 34.5,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    category: 'Accessories',
    countInStock: 40,
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight breathable running shoes with cushioned soles for maximum comfort.',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    category: 'Footwear',
    countInStock: 30,
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable drip coffee maker with a 12-cup glass carafe and auto shut-off.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
    category: 'Home',
    countInStock: 20,
  },
  {
    name: 'Desk Lamp',
    description: 'Adjustable LED desk lamp with three brightness levels and USB charging port.',
    price: 22.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    category: 'Home',
    countInStock: 50,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Product.deleteMany({});
    console.log('Existing products cleared.');

    await Product.insertMany(sampleProducts);
    console.log(`✅ Seeded ${sampleProducts.length} sample products successfully.`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
    process.exit(1);
  }
};

seedDB();
