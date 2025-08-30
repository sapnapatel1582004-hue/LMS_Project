import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js';
import educatorRouter  from './routes/educatorRoutes.js'
import { clerkWebhooks ,stripeWebhooks} from './controller/webhooks.js';
import { clerkMiddleware } from '@clerk/express';
import connectCloudinay from './configs/cloudinary.js';
import courseRouter  from './routes/courseRoute.js';
import userRouter  from './routes/userRoutes.js';
import axios from 'axios';


// initialize express 
const app = express();

// connect to db
await connectDB();
await connectCloudinay();


// middleware
app.use(cors());
app.use(clerkMiddleware())


// Routes
app.get('/', (req,res)=>{res.send("Smart API is working fine!")});
app.post('/clerk', express.json(), clerkWebhooks);
app.use('/api/educator', express.json(), educatorRouter);
app.use('/api/course', express.json(), courseRouter);
app.use('/api/user', express.json(), userRouter);
app.post('/stripe', express.raw({type: 'application/json'}), stripeWebhooks);




const PORT = process.env.PORT || 3000;

// New AI chatbot proxy route
app.post('/api/chat', express.json(), async (req, res) => {
  const { prompt } = req.body;

  try {
    const result = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
       model: "mistralai/mistral-7b-instruct",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          "Authorization": `Bearer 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`,  // store key in .env
          "Content-Type": "application/json"
        }
      }
    );

    res.json(result.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`);
    
})
