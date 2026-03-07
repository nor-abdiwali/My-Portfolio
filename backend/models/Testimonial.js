import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    text: { type: String, required: true },
    imageUrl: { type: String },
    imageFileId: { type: String }
}, { timestamps: true });

export default mongoose.model('Testimonial', testimonialSchema);
