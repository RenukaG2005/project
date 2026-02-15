const Product = require("../models/productModel");

const createProduct = async(req, res) => {
   try {
    const {Pname,description,price,category,brand,stock,image,rating,reviews,isAvailable} = req.body
    if(!Pname || !description || !price || !stock || !category){
        res.status(400).json({message:"All product details are required"})
    }
    const product = await Product.create({
        Pname,
        description,
        price,
        category,
        stock,
        image,
        brand,
        rating,
        reviews,
        isAvailable
    });
  res.status(201).json(product);
   } catch (error) {
    res.status(500).json({message:error.message})
   }
}

const getAllProducts = async(req, res) => {
    try {
        const products = await Product.find({});
        if(!products || products.length === 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json({
            message: "Products retrieved successfully",
            products: products
        });
    }
    catch(error){
        console.error('Error getting products:', error);
        res.status(500).json({message: "Error retrieving products"})
    }
}

module.exports = {createProduct, getAllProducts}