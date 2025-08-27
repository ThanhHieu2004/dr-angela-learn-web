//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming
import express from "express";
import {dirname} from "path";
import {fileURLToPath} from "url";
import { isContext } from "vm";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var isCorrectPassword = false;
function findTheSecret(req, res, next){
    var password = req.body["password"];
    if (password == "ILoveProgramming"){
        isCorrectPassword = true;
    } else {
        isCorrectPassword = false;
    }
}

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
})

// Must be before the post method

app.use(findTheSecret);

app.post("/check", (req, res) => {
    if (isCorrectPassword) {
        isCorrectPassword = false;
        res.sendFile(__dirname + "/public/secret.html");
    } else {
        res.redirect("/");
    }
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
})