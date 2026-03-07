import express from 'express';
import { getProjects, createProject, deleteProject, updateProject } from '../controllers/projectController.js';
import { upload } from '../middleware/imagekit.js';

const router = express.Router();

router.get('/', getProjects);
router.post('/', upload.single('image'), createProject);
router.patch('/:id', upload.single('image'), updateProject);
router.delete('/:id', deleteProject);

export default router;
