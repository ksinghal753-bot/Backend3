const express= require("express");
const app= express();
const port= 3000;

//parsing the body of the request is not done yet, so req.body is undefined
app.use(express.urlencoded({extended: true})); //middlewares
app.use(express.json());    //middleware

app.get("/register", (req, res)=>{
    let {user, password} = req.query;
    res.send(`Standard GET response. Welcome ${user}!`);
});

app.post("/register", (req, res)=>{
    let {user, password} = req.body;
    res.send(`Standard POST response. Welcome ${user}!`);
});

app.listen(port, ()=>{
    console.log(`Listening to port ${port}`);
});