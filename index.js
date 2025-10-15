//Asynchronous File system:-

const filesystem = require('fs')
console.log("file system")

filesystem.readFile("./hello.txt",(error,data)=>{
    if(error){
        console.log("unable to read file")
    }
    console.log(data.toString())
})

filesystem.writeFile("hello.txt","Hi This is Tom",(error,data)=>{
    if(error){
        console.log("unable to write data in file")
    }else{
        console.log("data written successfully")
    }
});

filesystem.appendFile("hello.txt","Hi how are you Tom",(err,data)=>{
    if(err){
        console.log("unable to append data")
    }else{
        console.log("data successfully added")
    }
});


//Synchronous File System:-

 const filesystem = require('fs')
const data=filesystem.readFileSync("log.txt",'utf-8')
console.log(data);

filesystem.writeFileSync("log.txt","hi how are you")
console.log("file written successfully")

filesystem.appendFileSync("log.txt","\n Hello world",'utf-8')
console.log("file appended successfully");

if(filesystem.existsSync("log.txt")){
    console.log("File exists")
}

filesystem.unlinkSync('example.txt')


//fs Promises Module:-

const fs = require("fs/promises")
async function readFile(){
    const data = await fs.readFile("example.txt","utf8")  
    console.log(data) 
}
readFile()

async function writeFile(){
    try{
        await fs.writeFile("example.txt","how are you")
        console.log("file written successfully")
    }catch(err){
        console.log("unable to write file")
    }
}
writeFile();


async function appendFile(){
    try{
        await fs.appendFile("example.txt","\n Hi I am Tom")
        console.log("file successfully appended")
    }catch(err){
        console.log("unable to append data to file")
    }
}
appendFile();

async function mkdir(){
    try{
        await fs.mkdir("./day1")
        console.log("successfully created a folder")
    }catch(err){
        console.log("unable to create a folder")
    } 
}
mkdir();

async function rmdir(){
    try{
        await fs.rmdir("./day1")
        console.log("successfully remove the folder")
    }catch(err){
        console.log("unable to remove the folder")
    }
}
rmdir();

//Node js Strems:-

const fs = require('fs');
const readable = fs.createReadStream("example.txt","utf-8")

readable.on("data",(chunk)=>{
    console.log("Received chunk:",chunk)
});

readable.on("end",()=>{
    console.log("fle reading completed")
});

readable.on("error",(err)=>{
    console.log("error:",err)
});


const writeStream = fs.createWriteStream("exp.txt","utf-8")

writeStream.write("Hello");
writeStream.write("How are you \n");
writeStream.end("Done writing");

writeStream.on("finish",()=>{
    console.log("writing finished")
})



