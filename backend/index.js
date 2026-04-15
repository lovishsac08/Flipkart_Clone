const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const JWT_SECRET = 'supersecret_flipkart_clone_jwt_key_123';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Flipkart Clone API is running!');
});

// Auth Middleware
const requireAuth = (req, res, next) => {
  const header = req.header('Authorization');
  if (!header) return res.status(401).json({ error: 'No token, authorization denied' });
  const token = header.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email }
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token is not valid' });
  }
};

// ------ AUTHENTICATION ------

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await prisma.user.findUnique({ where: { email } });
    if (user) return res.status(400).json({ error: 'User already exists' });
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    user = await prisma.user.create({
      data: { name, email, password: hashedPassword }
    });
    
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Signup failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) return res.status(400).json({ error: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: 'Auth check failed' });
  }
});

// ------ PRODUCTS ------

app.get('/api/products', async (req, res) => {
  const { search, category, minPrice, maxPrice, sort } = req.query;
  const where = {};
  
  if (search) where.title = { contains: search, mode: 'insensitive' };
  if (category) where.category = category;
  
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  let orderBy = {};
  if (sort === 'price_asc') orderBy = { price: 'asc' };
  else if (sort === 'price_desc') orderBy = { price: 'desc' };

  try {
    const products = await prisma.product.findMany({ where, orderBy });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ------ CART (Auth Required) ------

app.get('/api/cart', requireAuth, async (req, res) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: { product: true },
      orderBy: { createdAt: 'asc' }
    });
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

app.post('/api/cart', requireAuth, async (req, res) => {
  const { productId, quantity } = req.body;
  try {
    const existing = await prisma.cartItem.findFirst({
      where: { userId: req.user.id, productId },
    });
    if (existing) {
      const updated = await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + (quantity || 1) },
      });
      return res.json(updated);
    }
    const newCartItem = await prisma.cartItem.create({
      data: { userId: req.user.id, productId, quantity: quantity || 1 }
    });
    res.json(newCartItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

app.put('/api/cart/:id', requireAuth, async (req, res) => {
  try {
    const updated = await prisma.cartItem.update({
      where: { id: parseInt(req.params.id) },
      data: { quantity: req.body.quantity },
      include: { product: true }
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

app.delete('/api/cart/:id', requireAuth, async (req, res) => {
  try {
    await prisma.cartItem.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete cart item' });
  }
});

// ------ WISHLIST (Auth Required) ------

app.get('/api/wishlist', requireAuth, async (req, res) => {
  try {
    const wishlist = await prisma.wishlistItem.findMany({
      where: { userId: req.user.id },
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

app.post('/api/wishlist', requireAuth, async (req, res) => {
  try {
    const existing = await prisma.wishlistItem.findFirst({
      where: { userId: req.user.id, productId: req.body.productId }
    });
    if (existing) return res.status(400).json({ error: 'Already in wishlist' });

    const newItem = await prisma.wishlistItem.create({
      data: { userId: req.user.id, productId: req.body.productId }
    });
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
});

app.delete('/api/wishlist/:id', requireAuth, async (req, res) => {
  try {
    await prisma.wishlistItem.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete wishlist item' });
  }
});

// ------ ORDERS & EMAIL (Auth Required) ------

app.get('/api/orders', requireAuth, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: { orderItems: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.post('/api/orders', requireAuth, async (req, res) => {
  const { shippingAddress } = req.body;
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const totalAmount = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);

    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId: req.user.id,
          totalAmount,
          shippingAddress,
          status: 'COMPLETED',
          orderItems: {
            create: cartItems.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            }))
          }
        }
      });
      await tx.cartItem.deleteMany({ where: { userId: req.user.id } });
      return newOrder;
    });

    // Send mock email using Ethereal
    nodemailer.createTestAccount((err, account) => {
      if (err) return console.error('Failed to create a testing account. ' + err.message);

      let transporter = nodemailer.createTransport({
        host: account.smtp.host,
        port: account.smtp.port,
        secure: account.smtp.secure,
        auth: { user: account.user, pass: account.pass }
      });

      let message = {
        from: 'Flipkart Clone <no-reply@flipkart-clone.com>',
        to: req.user.email,
        subject: `Order Confirmation - #${order.id}`,
        text: `Thank you for your order! Your total is ₹${order.totalAmount}. We are shipping it to: ${shippingAddress}`,
        html: `<h3>Thank you for shopping!</h3><p>Your Order ID is: <b>#${order.id}</b></p><p>Total Amount: <b>₹${order.totalAmount}</b></p><p>Shipping Address: ${shippingAddress}</p>`
      };

      transporter.sendMail(message, (err, info) => {
        if (err) return console.log('Error occurred. ' + err.message);
        console.log('--- EMAIL SENT ---');
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
        console.log('------------------');
      });
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
