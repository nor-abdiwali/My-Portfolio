import Testimonial from '../models/Testimonial.js';
import { imagekit } from '../middleware/imagekit.js';

export const getTestimonials = async (req, res) => {
    try {
        const testimonials = await Testimonial.find();
        res.status(200).json(testimonials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createTestimonial = async (req, res) => {
    try {
        let imageUrl = '';
        let imageFileId = '';
        if (req.file) {
            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            imageUrl = response.url;
            imageFileId = response.fileId;
        }

        const newTestimonial = new Testimonial({
            name: req.body.name,
            role: req.body.role,
            text: req.body.text,
            imageUrl: imageUrl || req.body.imageUrl,
            imageFileId: imageFileId
        });

        const savedTestimonial = await newTestimonial.save();
        res.status(201).json(savedTestimonial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteTestimonial = async (req, res) => {
    try {
        const testimonial = await Testimonial.findById(req.params.id);
        if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });

        if (testimonial.imageFileId) {
            await imagekit.deleteFile(testimonial.imageFileId);
        }
        await Testimonial.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Testimonial deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const testimonial = await Testimonial.findById(id);
        if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });

        let updateData = { ...req.body };

        if (req.file) {
            // Delete old image if it exists
            if (testimonial.imageFileId) {
                try { await imagekit.deleteFile(testimonial.imageFileId); } catch (e) { console.error('Error deleting old image', e); }
            }

            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            updateData.imageUrl = response.url;
            updateData.imageFileId = response.fileId;
        }

        const updatedTestimonial = await Testimonial.findByIdAndUpdate(id, updateData, { new: true });
        res.status(200).json(updatedTestimonial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
