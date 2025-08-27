/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import inquirer from "inquirer";
import qr from "qr-image";
import {createWriteStream, writeFileSync} from "fs";
inquirer
  .prompt([
    /* Pass your questions in here */
    {
        "type": "input",
        "name": "webadress",
        message: 'What is your web address',
    }
  ])
  .then((answers) => {
    // Use user feedback for... whatever!!
    var qr_png = qr.image(answers.webadress, { type: 'png' });
    qr_png.pipe(createWriteStream('qr_img.png'));
    var png_string = qr.imageSync(answers.webadress, { type: 'png' });
    var file_txt = writeFileSync('web.txt', answers.webadress);
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
      console.log("Wrong 1");
    } else {
      // Something else went wrong
      console.log(error)
      console.log("Wrong 2");
    }
  });

