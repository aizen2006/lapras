import express from 'express';  


const app = express();
const PORT = 3000;

app.get("/health",(req,res) => {
    return res.status(200).json({
        message:"This server is healthy"
    });
})

app.listen(3000,() => {
    console.log(`Server is running at ${PORT}`)
});