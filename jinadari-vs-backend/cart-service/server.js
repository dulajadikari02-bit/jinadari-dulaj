require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./src/config/database');
const eurekaClient = require('./src/config/eureka');
const CartItem = require('./src/models/CartItem'); 

const app = express();


app.use(cors());
app.use(express.json()); 

const cartRoutes = require('./src/routes/cartRoutes');
app.use('/api/cart', cartRoutes);


app.get('/api/cart/health', (req, res) => {
    res.json({ message: 'Jinadari Cart Service is up and running!' });
});

const PORT = process.env.PORT || 5001;


app.listen(PORT, async () => {
    console.log(`Cart Service is running on port ${PORT}`);
    await connectDB();
    
    try {
        await sequelize.sync({ alter: true });
        console.log('Database synced! (CartItem table created)');
        
        
        eurekaClient.start((error) => {
            console.log(error || 'Cart Service registered successfully with Eureka!');
        });

    } catch (err) {
        console.error('❌ Error syncing database:', err);
    }
});