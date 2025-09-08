/**
 * title: connect to mongodb sever this file  
 * description: connect to mongodb server this file  , mongodb, react.js for ul
 * auther: Md: Tuhin ali 
 * date: 9-7-2025
 */

const mongoose =  require("mongoose");
const {severUrl} = require("./../../config");
const connectDB = async () => {
    try {
    console.log(severUrl);
    const coon = await mongoose.connect(severUrl);
    console.log(`server connect is successfully !${coon.connection.host}`);
    } catch (error) {
        console.log("server connect falied !", error.message);
        process.exit(1)// 1 is falied 0 it men success 
    };
} 

module.exports = connectDB;
