const mongoose = require("mongoose");
const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Atlas Connected Successfully");
    } catch (error) {
        console.log("MongoDB Connection Failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;






