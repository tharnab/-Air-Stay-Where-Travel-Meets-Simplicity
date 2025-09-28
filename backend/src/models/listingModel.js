import mongoose, { Schema } from 'mongoose'

const listingSchema = new Schema({
    title: {
        type: String,
        reuired: true
    },
    description: String,
    image: String,
    price: Number,
    location: String,
    country: String,
})

const Listing = mongoose.model("Listing", listingSchema);

export { Listing }