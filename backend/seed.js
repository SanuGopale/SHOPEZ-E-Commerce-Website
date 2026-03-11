const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');
const { Category } = require('./models/Admin');

const products = [
  {
    title: 'iPhone 12',
    description: 'Apple iPhone with 8GB ram and 128GB storage. A14 Bionic chip, OLED display.',
    mainImg: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop',
    category: 'Mobiles', gender: 'Unisex', sizes: [],
    price: 79999, discount: 15,
  },
  {
    title: 'Realme Buds',
    description: 'TWS buds with 10.2mm drivers, ANC, 30hr battery life.',
    mainImg: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop',
    category: 'Electronics', gender: 'Unisex', sizes: [],
    price: 3999, discount: 35,
  },
  {
    title: 'MRF Cricket Bat',
    description: 'Popular willow wood cricket bat used by professionals.',
    mainImg: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=400&fit=crop',
    category: 'Sports-Equipment', gender: 'Men', sizes: ['Short Handle', 'Long Handle'],
    price: 1699, discount: 23,
  },
  {
    title: 'Men\'s Casual Jacket',
    description: 'Stylish casual jacket for everyday wear. Available in multiple colors.',
    mainImg: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    category: 'Fashion', gender: 'Men', sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 1299, discount: 20,
  },
  {
    title: 'Samsung Galaxy S23',
    description: '200MP camera, Snapdragon 8 Gen 2, 5000mAh battery.',
    mainImg: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    category: 'Mobiles', gender: 'Unisex', sizes: [],
    price: 74999, discount: 10,
  },
  {
    title: 'Women\'s Running Shoes',
    description: 'Lightweight running shoes with cushioned sole and breathable mesh upper.',
    mainImg: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Sports-Equipment', gender: 'Women', sizes: ['5', '6', '7', '8', '9'],
    price: 2499, discount: 30,
  },
  {
    title: 'Laptop Stand',
    description: 'Ergonomic aluminum laptop stand, adjustable height, compatible with all laptops.',
    mainImg: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop',
    category: 'Electronics', gender: 'Unisex', sizes: [],
    price: 1599, discount: 15,
  },
  {
    title: 'Organic Mixed Nuts',
    description: 'Premium organic mixed nuts - almonds, cashews, walnuts. 500g pack.',
    mainImg: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=400&fit=crop',
    category: 'Groceries', gender: 'Unisex', sizes: [],
    price: 699, discount: 5,
  },
  {
    title: 'Bluetooth Speaker',
    description: 'Portable waterproof Bluetooth speaker with 12h battery, 360° sound.',
    mainImg: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    category: 'Electronics', gender: 'Unisex', sizes: [],
    price: 2999, discount: 25,
  },
  {
    title: 'Women\'s Kurti',
    description: 'Beautiful ethnic kurti with intricate embroidery. Cotton blend fabric.',
    mainImg: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop',
    category: 'Fashion', gender: 'Women', sizes: ['XS', 'S', 'M', 'L', 'XL'],
    price: 899, discount: 40,
  },
];

const categories = [
  { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=150&fit=crop' },
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=150&fit=crop' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop' },
  { name: 'Groceries', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=150&fit=crop' },
  { name: 'Sports-Equipment', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&h=150&fit=crop' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'Admin',
      email: 'admin@shopez.com',
      password: adminPassword,
      usertype: 'admin',
    });

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10);
    await User.create({
      username: 'John Doe',
      email: 'john@example.com',
      password: userPassword,
      usertype: 'user',
    });

    await Product.insertMany(products);
    await Category.insertMany(categories);

    console.log('✅ Database seeded successfully!');
    console.log('Admin: admin@shopez.com / admin123');
    console.log('User:  john@example.com / user123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seedDB();
