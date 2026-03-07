import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema({
    description: { type: String, required: true },
    imageUrl: { type: String },
    imageFileId: { type: String }
}, { timestamps: true });

export default mongoose.model('About', aboutSchema);
