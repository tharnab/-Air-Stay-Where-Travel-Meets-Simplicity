import mongoose, { Schema } from 'mongoose';

const reviewSchema = new Schema({
    comment: {
        type: String,
        required: true,
        minLength: 2,
        maxlength: 200,
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    date: {
        type: Date,
        default: Date.now
    }
})

const Review = mongoose.model("Review", reviewSchema);
export { Review };