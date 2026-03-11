const Cart = require('../models/Cart');

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const items = await Cart.find({ userId: req.user._id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/cart
const addToCart = async (req, res) => {
  try {
    const { productId, title, description, mainImg, sizes, quantity, price, discount } = req.body;
    const existing = await Cart.findOne({ userId: req.user._id, productId });
    if (existing) {
      existing.quantity += quantity || 1;
      await existing.save();
      return res.json(existing);
    }
    const item = await Cart.create({ userId: req.user._id, productId, title, description, mainImg, sizes, quantity: quantity || 1, price, discount });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/cart/:id
const updateCartItem = async (req, res) => {
  try {
    const item = await Cart.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { quantity: req.body.quantity },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Cart item not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/cart/:id
const removeFromCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/cart
const clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.user._id });
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
