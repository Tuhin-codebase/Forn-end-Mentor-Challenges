/**
 * title: auth route file  
 * description: create a full project use the express.js , mongodb, react.js for ul
 * auther: Md: Tuhin ali 
 * date: 9-7-2025
 */

const express = require("express");
const authRouter = express.Router();

authRouter.get("/singup", (req, res) => {
    res.send("Hello auth Router.js");
});

authRouter.get("/login", (req, res) => {
    res.send("Hello login Router.js");
});

authRouter.get("/logout", (req, res) => {
    res.send("Hello logout Router.js");
});



module.exports = authRouter;