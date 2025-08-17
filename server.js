import express from "express";
import dotenv from "dotenv"
import { sql } from "./config/db.js";
import ratelimiter from "./middleware/rateLimiter.js";
import transactionRoute from "./routes/transactionsRoute.js"

dotenv.config()

const app = express();

app.use(ratelimiter)
app.use(express.json());


const initDB = async () =>{
    try {
        await sql`CREATE TABLE IF NOT EXISTS transactions(
        id SERIAL PRIMARY KEY, 
        user_id VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        created_at DATE NOT NULL DEFAULT CURRENT_DATE
        )`
        console.log("Databased Initialized Successfully!")
    } catch (error) {
        console.log("Error Initializing Database!", error)
        process.exit(1)
    }
}

app.get("/",(req,res)=>{
    res.send("It is working! I got it!")
})

app.use("/api/transactions",transactionRoute)

initDB().then(()=>{
    app.listen(process.env.PORT,()=>{
    console.log("Server is up and running!")
 })
})
