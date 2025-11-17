const dotenv = require("dotenv");
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const userRoutes = require('./routes/user');
const productRoutes = require('./routes/product');



const app = express();
app.use(cors());
app.use(express.json());


connectDB(process.env.MONGO_URI);
app.use('/api/products', productRoutes);
app.use('/api/auth', require('./routes/auth'));
app.use("/api/cart", require("./routes/cartRoutes"));

app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', userRoutes);



app.get('/', (req,res) => res.send('Farmex API running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));