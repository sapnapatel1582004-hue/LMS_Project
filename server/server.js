import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js';
import educatorRouter  from './routes/educatorRoutes.js'
import { clerkWebhooks } from './controller/webhooks.js';
import { clerkMiddleware } from '@clerk/express';

// initialize express 
const app = express();

// connect to db
await connectDB();


// middleware
app.use(cors());
app.use(clerkMiddleware())


// Routes
app.get('/', (req,res)=>{res.send("Edemy API is working fine!")})
app.post('/clerk', express.json(), clerkWebhooks)
app.use('/api/educator', express.json(), educatorRouter)



const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`);
    
})
