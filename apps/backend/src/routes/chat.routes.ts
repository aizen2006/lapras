import { Router } from "express";

const app : Router = Router();
// later stage do add authentication
app.post("/",( req , res )=>{
    // validation
    const query = req.body.query;
    if(!query) {
        res.status(400).json({
            message : "Please enter a valid query "
        });
        return;
    }
    // main logic
    // add the sse headers before streaming texts
});


export { app };
