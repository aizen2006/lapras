import { Router } from "express";
import { sarvam } from "../utils/sarvam.js";
import { uploads } from "../middleware.js";


const app : Router = Router();

app.post("/",uploads.single("audio"),async(req,res)=>{
    const audio = req.file?.buffer;

    if(!audio) return res.status(400).json({
        message:"Please upload a correct Audio file"
    })

    try {
        const response = await sarvam.speechToText.transcribe({
            file: audio,
            model: "saaras:v3",
            mode: "translate",
        });
        
        return res.status(200).json({
            query: response.transcript ,
            status:"success"
        })
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            message:"Internal Server Error: Failed to transcribe the text",
            status:"failed"
        });
    }

});

export { app };