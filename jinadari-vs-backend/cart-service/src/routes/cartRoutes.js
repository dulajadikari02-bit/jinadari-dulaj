const express = require('express');
const router = express.Router();
const { addToCart, getCartItems, updateCartItem, removeCartItem, clearCart } = require('../controllers/cartController');


router.post('/add', addToCart);

router.get('/:userId', getCartItems);

router.put('/update/:id', updateCartItem);

router.delete('/remove/:id', removeCartItem);

router.delete('/clear/:userId', clearCart);

module.exports = router;