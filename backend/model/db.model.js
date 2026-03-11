import mongoose from 'mongoose';

const dbSchema = new mongoose.Schema({
    image_url: { type: String, required: true },
    votes: { type: Number, default: 0, required: true },
    created_at: { type: Date, default: Date.now }
})

const catModel = mongoose.model('cat-collection', dbSchema);

export default catModel;