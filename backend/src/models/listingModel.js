import mongoose, { Schema } from 'mongoose'

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minLength: 10,
        maxLength: 100
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minLength: 15,
        maxLength: 1000
    },
    image: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                return /^https?:\/\/.+\..+/.test(v);
            },
            message: 'Please provide a valide image URL'
        }
    },
    price: {
        type: Number,
        reuired: true,
        min:[0, 'Price cannot be negative']
    },
    location: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 50
    },
    country: {
        type: String,
        required: true,
        trim: true,
        minLength: 4,
        maxLength: 56
    },
},{
    timestamps: true
})

const Listing = mongoose.model("Listing", listingSchema);

export { Listing }