import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import morgan from "morgan";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;
app.use(morgan("tiny"));
app.use(express.urlencoded({ extended: true }));
var bandName = "";

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function bandNameGenerator(req, res, next){
  var street = req.body.street;  // req.body["street"]
  var pet = req.body.pet;  // req.body["pet"]
  bandName = street + pet;
  next();
}

app.use(bandNameGenerator); 

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
})

app.post("/submit", (req, res) => {
  
  res.send(`<h1>Your band's name is: </h1><p>${bandName}</p>`);
})