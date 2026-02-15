const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })
        console.log("database connected successfully")
    } catch (error) {
       console.error("database connection error",error)
    }
}

module.exports = connectDb
