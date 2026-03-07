import Home from '../models/Home.js';
import { imagekit } from '../middleware/imagekit.js';

export const getHome = async (req, res) => {
    try {
        const home = await Home.findOne();
        res.status(200).json(home || {});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateHome = async (req, res) => {
    try {
        let updateData = { ...req.body };

        if (req.file) {
            const home = await Home.findOne();
            if (home && home.imageFileId) {
                try { await imagekit.deleteFile(home.imageFileId); } catch (e) { console.error('Error deleting old image', e); }
            }

            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            updateData.imageUrl = response.url;
            updateData.imageFileId = response.fileId;
        }

        const home = await Home.findOneAndUpdate({}, updateData, { new: true, upsert: true });
        res.status(200).json(home);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
export const deleteHome = async (req, res) => {
    try {
        const home = await Home.findOne();
        if (home && home.imageFileId) {
            await imagekit.deleteFile(home.imageFileId);
        }
        await Home.findOneAndDelete({});
        res.status(200).json({ message: "Home settings cleared" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
