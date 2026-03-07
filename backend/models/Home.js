import mongoose from 'mongoose';

const homeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    greeting: { type: String, required: true },
    experienceYears: { type: Number, default: 1 },
    completedProjects: { type: Number, default: 20 },
    happyClients: { type: Number, default: 15 },
    imageUrl: { type: String },
    imageFileId: { type: String }
}, { timestamps: true });

export default mongoose.model('Home', homeSchema);
