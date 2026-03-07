import express from 'express';
import { getAbout, updateAbout, deleteAbout } from '../controllers/aboutController.js';
import { upload } from '../middleware/imagekit.js';

const router = express.Router();

router.get('/', getAbout);
router.post('/', upload.single('image'), updateAbout);
router.delete('/', deleteAbout);

export default router;
