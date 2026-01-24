// writeFileSync(filepath,data,optional)
// readFileSync(filepath,optional)
// appendFileSync(filepath,data,optional)
// unlikeFileSync(filepath,optional)


// const fs = require ("fs");
// const path = require("path");

// const fileName = "crud.txt";
// const filePath = path.join(__dirname, fileName);
// console.log(filePath);
// const readFile = fs.readFileSync(filePath, "utf-8");
//  console.log (readFile); 

// const fs = require ("fs");
// const path = require("path");

// const fileName = "crud.txt";
// const filePath = path.join(__dirname,  fileName);
// console.log(filePath);
// const updateFile = fs.appendFileSync(filePath,"wassup", "utf-8");
//  console.log (updateFile);

//  fs.writeFile(filePath, data,callback)




const fs=require("fs/promises")
const path=require("path")

const fileName="await.txt";
const filePath=path.join(__dirname,fileName);

const writeFileExample=async()=>{
    try{
       await fs.writeFile(filePath, "Hello","utf-8");
        console.log("Successful");
    } catch(err){
        console.log(err);
    }
}
writeFileExample();


async function writeFileExample() {
    await fs.writeFile(filePath,"Message sent","utf-8");
    console.log("Successfully sent");
}
writeFileExample();



const readFileExample=async()=>{
    try{
       const data=await fs.readFile(filePath, "utf-8");
        console.log(data);
    } catch(err){
        console.log(err);
    }
}
readFileExample();


const appendFileExample=async()=>{
    try{
      await fs.appendFile(filePath,"New" ,"utf-8");
        console.log(data);
    } catch(err){
        console.log(err);
    }
}
appendFileExample();



const unlinkFileExample=async()=>{
    try{
       await fs.unlink(filePath,);
        console.log("Success");
    } catch(err){
        console.log(err);
    }
}
unlinkFileExample();


