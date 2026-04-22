// //step 1: Import the express module
const express = require('express');

// //step 2: create an express application instances
const app = express();
const studentinfo = [
    {name: "Alice", age: 20, grade: "A"},
{name: "Bob", age: 21, grade: "B"},
{name: "Charlie", age: 22, grade: "C"}
]

app.get("/All-data",(req , res)=>{
    res.json(studentinfo[0])
})

//step 3: Define a route handler for GET requires to
app.get('/', function(req, res){
    res.send('Hello, World! Welcome to express.js!');
});
app.get("/about", (request , response)=>{
    response.send("this is contact page")
})

app.get("/contact", (request , response)=>{
    response.send("this is contact page")
})

// Step 4: Start listening on port 3000
app.listen(3000, function(){
    console.log('Server is up and running');
});