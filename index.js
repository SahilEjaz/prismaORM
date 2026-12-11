import express from "express"
import { PrismaClient } from "@prisma/client"
import dotenv from "dotenv"

const app = express()
const PORT = 3000

const prisma = new PrismaClient()

async function CheckDBConnection (){
    try {
        await prisma.$connect()
        console.log("Connect to mongodb");
    } catch (error) {
        console.log(error);
        
    }
}
CheckDBConnection()


app.get('/',(req,res)=>{
    res.send("hello")
})

app.use(express.json())

app.post('/users', async(req, res)=>{
    const {email, name, age}= req.body

    try {
       const user= await prisma.user.create({
        data:{
            email,
            name,
            age
        }
       })
       res.json(user)
        
    } catch (error) {
        res.status(500).json(error.message)
        
    }
})

app.get('/users', async(req,res)=>{
    try {
        const user= await prisma.user.findMany()
        res.json(user)
        
    } catch (error) {
        res.status(500).json({error:error.message})
        
    }
})

app.listen(PORT,()=>{
    console.log("Server is running" + PORT)
})