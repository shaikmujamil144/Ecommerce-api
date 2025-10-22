const express = require('express');
const cors = require('cors');
const os = require('os');
const logger = require('./middleware/logger');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use('/products', productRoutes);

// Health check route
app.get('/', (req, res) => {
    res.json({ 
        message: 'E-commerce API is running',
        endpoints: {
            products: '/products (GET, POST)'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
});