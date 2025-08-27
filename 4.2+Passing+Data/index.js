import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import { fileURLToPath } from "url";
import { count } from "console";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

function countLetters(req, res){
  var name = req.body["fName"] + req.body["lName"];
  // var numberOfLetters = req.body["fName"].length + req.body["lName"].length
  return name.length;
}

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render(__dirname + "/views/index.ejs");
});

app.post("/submit", (req, res) => {
  res.render(__dirname + "/views/index.ejs", 
    {countLetters: countLetters(req, res)}
  )
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
