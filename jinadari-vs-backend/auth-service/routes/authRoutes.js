const express = require('express');

const { register, login, getProfile, updateAddress } = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile/:email', getProfile);
router.put('/profile/update-address', updateAddress);

router.get('/users', (req, res) => {
    try {
        const customers = [
            { id: 1, name: "Sachini", email: "sachini@gmail.com", phone: "0771122334" },
            { id: 2, name: "Dulaj", email: "dulaj@gmail.com", phone: "0719988776" }
        ];
        res.status(200).json(customers);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

module.exports = router;