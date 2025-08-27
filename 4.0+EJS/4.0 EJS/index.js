import express from "express";
import ejs from "ejs";
import {dirname} from "path";
import { fileURLToPath } from "url";

const port = 3000;
const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));
const view = __dirname + "/views/solution.ejs";

app.get("/", (req, res) => {
    const d = new Date();
    var day = d.getDay(); // # Sunday = 0; Monday = 1
    if (day === 0 || day === 1){
        res.render(view,
            { dayType: "the weekend", 
              advice: "have fun",
            }
         );
    } else {
        res.render(view,
            { dayType: "a weekday", 
              advice: "work hard",
            }
         );
    }
})

app.listen(port, () => {
    console.log(`Server is running on ${port}.`);
})
