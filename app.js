const  express = require("express")


const app = express()

 app.use(express.json())
 app.use(express.urlencoded({extended:true}))

 app.get("/",(req,res)=>{
    res.send("this is default")
 })

 app.get("/note",(req,res)=>{
    res.send("note section")
 })














app.listen(5000,()=>{
    console.log("server is running now")
})