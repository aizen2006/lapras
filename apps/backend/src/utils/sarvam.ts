import { SarvamAIClient } from "sarvamai";
import 'dotenv/config';

if(!process.env.SARVAM_API_KEY){
    throw new Error("Sarvam Api key not found");
}

export const sarvam = new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAM_API_KEY
})