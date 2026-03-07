import mongoose from 'mongoose';

const contactInfoSchema = new mongoose.Schema({
    email: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('ContactInfo', contactInfoSchema);
