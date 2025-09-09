const express = require("express")
const cors = require("cors")

require("dotenv").config();


// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req,res)=> res.send("server is running"))

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})