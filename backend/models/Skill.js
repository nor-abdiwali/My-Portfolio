import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    level: { type: Number, required: true }, // percentage 0-100
    category: { type: String, required: true } // Frontend, Backend, Tools
}, { timestamps: true });

export default mongoose.model('Skill', skillSchema);
