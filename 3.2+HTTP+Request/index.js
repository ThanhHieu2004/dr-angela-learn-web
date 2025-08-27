import express from "express";

var app = express();

app.get("/", (req, res) => {
    // console.log(req.rawHeaders);
    res.send("<h1>Hello World!</h1>");
})

app.get("/contact", (req, res) => {
    console.log(req.rawHeaders);
    res.send("<h1>Contact me!</h1>");
})

app.get("/about", (req, res) => {
    console.log(req.rawHeaders);
    res.send("<h1>About us</h1>");
})


app.listen(3000, () => {
    console.log("Server is running on port 3000.")
})