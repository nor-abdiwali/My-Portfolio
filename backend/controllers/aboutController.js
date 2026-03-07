import About from '../models/About.js';
import { imagekit } from '../middleware/imagekit.js';

export const getAbout = async (req, res) => {
    try {
        const about = await About.findOne();
        res.status(200).json(about || {});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateAbout = async (req, res) => {
    try {
        let updateData = { ...req.body };

        if (req.file) {
            const about = await About.findOne();
            if (about && about.imageFileId) {
                try { await imagekit.deleteFile(about.imageFileId); } catch (e) { console.error('Error deleting old image', e); }
            }

            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            updateData.imageUrl = response.url;
            updateData.imageFileId = response.fileId;
        }

        const about = await About.findOneAndUpdate({}, updateData, { new: true, upsert: true });
        res.status(200).json(about);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
export const deleteAbout = async (req, res) => {
    try {
        const about = await About.findOne();
        if (about && about.imageFileId) {
            await imagekit.deleteFile(about.imageFileId);
        }
        await About.findOneAndDelete({});
        res.status(200).json({ message: "About settings cleared" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
