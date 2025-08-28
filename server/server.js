import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js';

// initialize express 
const app = express();

// connect to db
await connectDB();


// middleware
app.use(cors());


// Routes
app.get('/', (req,res)=>{res.send("Edemy API is working fine!")})




const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`);
    
})
