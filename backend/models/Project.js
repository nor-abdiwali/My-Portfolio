import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    imageFileId: {
        type: String,
    },
    projectLink: {
        type: String,
    },
    githubLink: {
        type: String,
    },
    category: {
        type: String,
        default: 'Web',
    },
    technologies: {
        type: [String],
        default: [],
    }
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
