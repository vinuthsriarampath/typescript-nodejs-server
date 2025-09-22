import express from "express";

const app = express();
const port:number=8080;

app.get('/',(_req,res)=>{
    res.send("Server is working!!");
});

app.listen(port,()=>{
    console.info(`Server is listning to port ${port}`);
});