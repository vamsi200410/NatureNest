const express = require('express');
const db = require('../database');
const jwt = require('jsonwebtoken');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_123'); // We use price_data for dynamic products

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const verifyAuth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ success: false, message: 'No token' });
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ success: false, message: 'Invalid token' });
        req.user = decoded;
        next();
    });
};

const verifyAdmin = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ success: false, message: 'No token' });
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err || decoded.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
        req.user = decoded;
        next();
    });
};

// Create an order and return Stripe Session ID
router.post('/checkout', verifyAuth, async (req, res) => {
    const { items, shippingAddress, totalAmount } = req.body;
    // items should be an array of { name, price, quantity }
    // Since we don't have a Stripe secret key provided yet, we'll simulate the checkout session 
    // if Stripe can't be called, but we'll try to call the Stripe SDK first.

    try {
        const lineItems = items.map(item => ({
            price_data: {
                currency: 'inr',
                product_data: { name: item.name },
                unit_amount: Math.round(item.price * 100), // convert to paise
            },
            quantity: item.quantity,
        }));

        // If Stripe secret is just a placeholder, this might fail, but it's the correct implementation.
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${FRONTEND_URL}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${FRONTEND_URL}/cart`,
        });

        // Save order in db as pending
        db.run(
            `INSERT INTO orders (user_id, stripe_session_id, total_amount, status, shipping_address, items) VALUES (?, ?, ?, ?, ?, ?)`,
            [req.user.id, session.id, totalAmount, 'Pending', shippingAddress, JSON.stringify(items)],
            function (err) {
                if (err) return res.status(500).json({ success: false, message: 'Database error' });
                res.json({ success: true, url: session.url, sessionId: session.id, orderId: this.lastID });
            }
        );

    } catch (error) {
        console.error('Stripe error:', error.message);
        res.status(500).json({ success: false, message: 'Payment gateway error', error: error.message });
    }
});

// Used by webhook to confirm order ideally, but here we can just add a simple endpoint to mark as paid
router.post('/confirm', verifyAuth, (req, res) => {
    const { sessionId } = req.body;
    db.run(`UPDATE orders SET status = 'Paid' WHERE stripe_session_id = ? AND user_id = ?`, [sessionId, req.user.id], function (err) {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        res.json({ success: true, message: 'Order marked as paid' });
    });
});

// View My Orders
router.get('/my-orders', verifyAuth, (req, res) => {
    db.all(`SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC`, [req.user.id], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: 'Db error' });
        const orders = rows.map(r => ({ ...r, items: JSON.parse(r.items) }));
        res.json({ success: true, orders });
    });
});

// Admin: View all orders
router.get('/admin/orders', verifyAdmin, (req, res) => {
    db.all(`SELECT orders.*, users.name as user_name, users.email as user_email FROM orders JOIN users ON orders.user_id = users.id ORDER BY orders.id DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: 'Db error' });
        const orders = rows.map(r => ({ ...r, items: JSON.parse(r.items) }));
        res.json({ success: true, orders });
    });
});

// Admin: Update order status
router.patch('/admin/orders/:id', verifyAdmin, (req, res) => {
    const { status } = req.body;
    db.run(`UPDATE orders SET status = ? WHERE id = ?`, [status, req.params.id], function (err) {
        if (err) return res.status(500).json({ success: false, message: 'Db error' });
        res.json({ success: true, message: 'Order status updated' });
    });
});

module.exports = router;
