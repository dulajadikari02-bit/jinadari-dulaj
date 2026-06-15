const express = require('express');
const cors = require('cors');
require('dotenv').config();


const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());
app.use(cors());


app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
    console.log(`Authentication Service is running on port ${PORT}`);
});