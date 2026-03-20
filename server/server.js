import express, { json } from "express";
import cors from "cors";
import { config } from "dotenv";
import connectDB from "./db/connection.js";
import airoute from "./routes/ai.js"

config();


const app = express();

app.use(cors());
app.use(json());
app.use("/api", airoute );

// DB connect
connectDB();



app.listen(5000, () => {
  console.log("Server running on port 5000");
});