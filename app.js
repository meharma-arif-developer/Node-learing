//Built-in modules fs
const fs = require('fs');

fs.writeFileSync('students.txt', 'Meharma Arif');
console.log("file created successfully");
const data =fs.readFileSync('students.txt', 'utf8');
console.log(data);
// Builtin modules path
const path = require('path');
const filePath = path.join(__dirname, 'students.txt');
console.log(filePath);
console.log(path.extname("students.txt"));
console.log(path.basename("students.txt"));
// built-in modules os

const os = require('os');
console.log("Operating System:" , os.platform());
console.log("free memory:" , os.freemem());
console.log("total memory:" ,os.totalmem());
console.log("CPU architecture:" ,os.arch());
console.log("Home Directory:" ,os.homedir());