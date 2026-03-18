const express = require('express');
const db = require('../database');
const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const jwt = require('jsonwebtoken');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// Middleware to verify Admin
const verifyAdmin = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ success: false, message: 'No token provided' });

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ success: false, message: 'Invalid token' });
        if (decoded.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
        req.user = decoded;
        next();
    });
};

// Configure Multer (memory storage for upload to Cloudinary directly)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Get all products
router.get('/', (req, res) => {
    db.all(`SELECT * FROM products ORDER BY id DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });

        // Parse variants if stored as JSON string
        const products = rows.map(p => ({
            ...p,
            variants: p.variants ? JSON.parse(p.variants) : []
        }));
        res.json({ success: true, products });
    });
});

// Get single product
router.get('/:id', (req, res) => {
    db.get(`SELECT * FROM products WHERE id = ?`, [req.params.id], (err, product) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

        product.variants = product.variants ? JSON.parse(product.variants) : [];
        res.json({ success: true, product });
    });
});

// Admin: Add new product
router.post('/', verifyAdmin, (req, res) => {
    const { name, description, price, category, image_url, variants } = req.body;
    const variantsStr = variants ? JSON.stringify(variants) : JSON.stringify([]);

    db.run(
        `INSERT INTO products (name, description, price, category, image_url, variants) VALUES (?, ?, ?, ?, ?, ?)`,
        [name, description, price, category, image_url, variantsStr],
        function (err) {
            if (err) return res.status(500).json({ success: false, message: 'Database error' });
            res.status(201).json({ success: true, product_id: this.lastID, message: 'Product created' });
        }
    );
});

// Admin: Update product
router.put('/:id', verifyAdmin, (req, res) => {
    const { name, description, price, category, image_url, variants } = req.body;
    const variantsStr = variants ? JSON.stringify(variants) : JSON.stringify([]);

    db.run(
        `UPDATE products SET name = ?, description = ?, price = ?, category = ?, image_url = ?, variants = ? WHERE id = ?`,
        [name, description, price, category, image_url, variantsStr, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ success: false, message: 'Database error' });
            res.json({ success: true, message: 'Product updated' });
        }
    );
});

// Admin: Delete product
router.delete('/:id', verifyAdmin, (req, res) => {
    db.run(`DELETE FROM products WHERE id = ?`, [req.params.id], function (err) {
        if (err) return res.status(500).json({ success: false, message: 'Database error' });
        res.json({ success: true, message: 'Product deleted' });
    });
});

// Admin: Upload Image to Cloudinary
router.post('/upload', verifyAdmin, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image file provided' });

    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = 'data:' + req.file.mimetype + ';base64,' + b64;

    cloudinary.uploader.upload(dataURI, { folder: 'vaaradhi_farms' }, (error, result) => {
        if (error) return res.status(500).json({ success: false, message: 'Cloudinary upload error', error });
        res.json({ success: true, url: result.secure_url });
    });
});

module.exports = router;
