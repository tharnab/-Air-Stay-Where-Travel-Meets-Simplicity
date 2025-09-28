import "dotenv/config";
import mongoose from "mongoose";
import { Listing } from "../models/listingModel.js";
import { data } from "./data.js";


const start = async () => {
  try {
    const connectionDB = await mongoose.connect(process.env.MONGO_DB);
  } catch (e) {
    console.log(`err: ${e.message}`);
  }
};

start();

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(data);
    console.log('data was iniatialized')
}

initDB();
