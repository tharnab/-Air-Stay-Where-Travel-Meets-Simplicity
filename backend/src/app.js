import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import listingRoutes from './routes/listingRoutes.js'
import reviewRouter from "./routes/reviewRoutes.js"

const app = express();

app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));


//routes
app.use('/api/v1/listings', listingRoutes);
app.use('/api/v1/listings/:id/reviews', reviewRouter);


app.get('/home', (req, res) => {
    res.json({ name : "Arnab Chakraborty "})
    console.log("Hi a")
})

const start = async () => {
  try {
    const connectionDB = await mongoose.connect(process.env.MONGO_DB);

    console.log(`Mongo DB connected succesfully `);

    app.listen(app.get("port"), () => {
      console.log(`App is lintening on port ${app.get("port")}`);
    });
  } catch (err) {
    console.log(`Error ${err}`);
  }
};

start();
