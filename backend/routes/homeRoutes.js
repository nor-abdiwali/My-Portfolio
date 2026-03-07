import express from 'express';
import { getHome, updateHome, deleteHome } from '../controllers/homeController.js';
import { upload } from '../middleware/imagekit.js';

const router = express.Router();

router.get('/', getHome);
router.post('/', upload.single('image'), updateHome);
router.delete('/', deleteHome);

export default router;
