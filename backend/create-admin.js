const bcrypt = require('bcryptjs');
const db = require('./database');

const createAdmin = async () => {
    try {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        db.run(
            `INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)`,
            ['Admin', 'admin@admin.com', '+919876543210', hashedPassword, 'admin'],
            function (err) {
                if (err) {
                    console.error('Error creating admin:', err.message);
                } else {
                    console.log('Admin user created successfully!');
                    console.log('Email: admin@admin.com');
                    console.log('Password: admin123');
                }
                process.exit(0);
            }
        );
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createAdmin();
