import express from 'express';  
import  cors from "cors";
import { app as chat } from './routes/chat.routes.js';
import { app as voice } from './routes/voice.routes.js';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT ?? 3000;


// setup later add security headers also
app.use(cors())
app.use(express.json())

//unprotected routes
app.get("/health",(_,res) => {
    return res.status(200).json({
        message:"This server is healthy"
    });
});

//protected routes ( will add auth middleware)

app.use("/chat",chat);
app.use("/voice",voice);



app.listen(3000,() => {
    console.log(`Server is running at ${PORT}`)
});