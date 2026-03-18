const express = require('express');
const router = express.Router();
const db = require('../database');

// Submit contact form
router.post('/', (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    db.run(
        `INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)`,
        [name, email, subject, message],
        function (err) {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'Server error while saving contact.' });
            }
            res.status(201).json({ success: true, message: 'Message sent successfully!', id: this.lastID });
        }
    );
});

// Admin can retrieve all contacts (assuming auth middleware could be added later if needed)
router.get('/admin', (req, res) => {
    db.all(`SELECT * FROM contacts ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, error: err.message });
        res.json({ success: true, contacts: rows });
    });
});

module.exports = router;
