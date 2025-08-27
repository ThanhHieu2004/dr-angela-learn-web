const fs = require('fs');

fs.writeFile('message.txt', 'Hello from Hius!', (err) => {
    if (err) throw err;
    console.log("Successfully saved file!");
});



fs.readFile('message.txt', "utf-8", (err, data) => {
    if (err) throw err;
    console.log(data);
});
