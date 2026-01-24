const fs = require ("fs");
const path = require("path");

const fileName = "crud.txt";
const filePath = path.join(__dirname, fileName);
console.log(filePath);
 fs.appendFile(filePath,"All good","utf-8" ,
    (err) => {
    if (err) console.error(err);
    else console.log ("File saved");
 });
  


