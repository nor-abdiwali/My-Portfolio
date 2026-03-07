import express from 'express';
import { getTestimonials, createTestimonial, deleteTestimonial, updateTestimonial } from '../controllers/testimonialController.js';
import { upload } from '../middleware/imagekit.js';

const router = express.Router();

router.get('/', getTestimonials);
router.post('/', upload.single('image'), createTestimonial);
router.patch('/:id', upload.single('image'), updateTestimonial);
router.delete('/:id', deleteTestimonial);

export default router;
