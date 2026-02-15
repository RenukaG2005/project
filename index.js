const express = require("express");
const AuthRoutes = require("./Routes/authRoutes");
const ProductRoutes = require("./Routes/productRoutes")
const connectDb = require("./config/db") 
require('dotenv').config()  

const app = express();
const PORT = 3000;
app.use(express.json());
connectDb();

app.use("/auth",AuthRoutes);
app.use("/product",ProductRoutes);

app.listen(PORT, () => {
    console.log(`server is running on PORT ${PORT}`)
})

