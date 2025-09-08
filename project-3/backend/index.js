/**
 * title: Full project in valided user or index.js  file  
 * description: create a full project use the express.js , mongodb, react.js for ul
 * auther: Md: Tuhin ali 
 * date: 9-7-2025
 */

const express = require("express");
const app = express();
const connectDB = require("./db/connnectDB");
const authRouter = require("./routes/auth.route");

app.get('/', (req, res) => {
    res.send("Hello sir ");
});

app.use("/api/auth/", authRouter);

app.listen(3000, () => {
    connectDB();
    console.log("this server is runnig ! 3000");
});