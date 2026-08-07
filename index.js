const fs = require("fs");
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from the server that is created by Kanhu");
});

server.listen(8000, "127.0.0.1", () => {
  console.log("Listening to the server 8000");
});

//BLOCKING CODE
// const textIn = fs.readFileSync("./txt/input.txt", "utf-8");
// console.log(textIn);

// const textOut = `Hello My Name is Kanhu learning nodejs by Jonas. \n this is the sample ${textIn}.\n Created by ${Date.now()}`;
// fs.writeFileSync("./txt/output.txt", textOut);
// console.log("File Created!");

// ASYNCHRONOUS CODE
// console.log("Start");

// fs.readFile("./txt/start.txt", "utf-8", (err, data1) => {
//   if (err) return console.log("Error");

//   fs.readFile(`./txt/${data1}`, "utf-8", (err, data2) => {
//     fs.readFile("./txt/output.txt", "utf-8", (err, data3) => {
//       fs.writeFile("./txt/final.txt", `${data3}`, "utf-8", (err) => {
//         console.log(`File written`);
//       });
//     });
//   });
// });

// console.log("end");
