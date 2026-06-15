const CartItem = require('../models/CartItem');


const addToCart = async (req, res) => {
    try {
        const { userId, productId, productName, size, color, quantity, price, imageUrl } = req.body;

        let existingItem = await CartItem.findOne({
            where: { userId, productId, size, color }
        });

        if (existingItem) {
            existingItem.quantity += quantity;
            await existingItem.save();
            return res.status(200).json({ message: 'Cart item quantity updated!', cartItem: existingItem });
        }

        const newCartItem = await CartItem.create({
            userId, productId, productName, size, color, quantity, price, imageUrl
        });

        res.status(201).json({ message: 'Product added to cart successfully!', cartItem: newCartItem });
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ message: 'Internal Server Error', error });
    }
};


const getCartItems = async (req, res) => {
    try {
        const { userId } = req.params;
        const items = await CartItem.findAll({ where: { userId } });
        res.status(200).json(items);
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ message: 'Internal Server Error', error });
    }
};


const updateCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        const item = await CartItem.findByPk(id);
        if (!item) return res.status(404).json({ message: 'Cart item not found!' });

        item.quantity = quantity;
        await item.save();

        res.status(200).json({ message: 'Cart item updated successfully!', cartItem: item });
    } catch (error) {
        console.error('Error updating cart item:', error);
        res.status(500).json({ message: 'Internal Server Error', error });
    }
};


const removeCartItem = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await CartItem.findByPk(id);
        if (!item) return res.status(404).json({ message: 'Cart item not found!' });

        await item.destroy();
        res.status(200).json({ message: 'Item removed from cart successfully!' });
    } catch (error) {
        console.error('Error removing cart item:', error);
        res.status(500).json({ message: 'Internal Server Error', error });
    }
};


const clearCart = async (req, res) => {
    try {
        const { userId } = req.params; 
        
        
        await CartItem.destroy({
            where: { userId: userId }
        });
        
        res.status(200).json({ message: "Cart cleared successfully!" });
    } catch (error) {
        console.error("Error clearing cart:", error);
        res.status(500).json({ error: "Failed to clear cart" });
    }
};

module.exports = { addToCart, getCartItems, updateCartItem, removeCartItem, clearCart };