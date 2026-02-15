const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    Pname: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Please enter product description"]
    },
    price: {
        type: Number,
        required: [true, "Please enter product price"],
        min: [0, "Price cannot be negative"]
    },
    category: {
        type: String,
        required: [true, "Please specify product category"]
    },
    brand: {
        type: String,
        default: "Generic"
    },
    stock: {
        type: Number,
        required: [true, "Please enter stock quantity"],
        min: [0, "Stock cannot be negative"]
    },
    image: {
        type: String,
        required: [true, "Please provide product image URL"],
        default:"https://www.shutterstock.com/image-vector/missing-picture-page-website-design-600nw-1552421075.jpg"
    },
    rating: {
        type: Number,
        default: 0,
        min: [0, "Rating cannot be less than 0"],
        max: [5, "Rating cannot exceed 5"]
    },
    reviews: {
        type: Number,
        default: 0
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Product = mongoose.model("Product",productSchema);
module.exports = Product;