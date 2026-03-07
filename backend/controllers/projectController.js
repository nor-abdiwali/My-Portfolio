import Project from '../models/Project.js';
import { imagekit } from '../middleware/imagekit.js';

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createProject = async (req, res) => {
    console.log("Backend: Received create project request", req.body);
    try {
        let imageUrl = '';
        let imageFileId = '';

        if (req.file) {
            console.log("Backend: Uploading image to ImageKit...");
            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            imageUrl = response.url;
            imageFileId = response.fileId;
            console.log("Backend: Image uploaded successfully", imageUrl);
        }

        const newProject = new Project({
            title: req.body.title,
            description: req.body.description,
            imageUrl: imageUrl || req.body.imageUrl,
            imageFileId: imageFileId,
            projectLink: req.body.projectLink,
            githubLink: req.body.githubLink,
            category: req.body.category || 'Web',
            technologies: req.body.technologies ? JSON.parse(req.body.technologies) : []
        });

        console.log("Backend: Saving project to database...");
        const savedProject = await newProject.save();
        console.log("Backend: Project saved successfully");
        res.status(201).json(savedProject);
    } catch (error) {
        console.error("Backend Error:", error.message);
        res.status(400).json({ message: error.message });
    }
};

// Add update and delete as needed
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: "Project not found" });

        // Delete image from ImageKit if exists
        if (project.imageFileId) {
            await imagekit.deleteFile(project.imageFileId);
        }

        await Project.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Project deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`Backend: Received PATCH request for ID: ${id}`);
        const project = await Project.findById(id);

        if (!project) {
            console.log(`Backend: Project with ID ${id} NOT FOUND in database.`);
            return res.status(404).json({ message: `Project with ID ${id} not found` });
        }
        console.log(`Backend: Found project: ${project.title}`);

        let imageUrl = project.imageUrl;
        let imageFileId = project.imageFileId;

        // If a new image is uploaded, delete the old one and upload the new one
        if (req.file) {
            if (imageFileId) {
                try {
                    await imagekit.deleteFile(imageFileId);
                } catch (err) {
                    console.log("Error deleting old file from ImageKit:", err.message);
                }
            }
            const response = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });
            imageUrl = response.url;
            imageFileId = response.fileId;
        }

        let technologies = project.technologies;
        if (req.body.technologies) {
            try {
                technologies = JSON.parse(req.body.technologies);
            } catch (err) {
                console.error("Invalid technologies format, expected JSON array string");
            }
        }

        const updateData = {
            title: req.body.title || project.title,
            description: req.body.description || project.description,
            imageUrl: imageUrl,
            imageFileId: imageFileId,
            projectLink: req.body.projectLink !== undefined ? req.body.projectLink : project.projectLink,
            githubLink: req.body.githubLink !== undefined ? req.body.githubLink : project.githubLink,
            category: req.body.category || project.category || 'Web',
            technologies: technologies
        };

        const updatedProject = await Project.findByIdAndUpdate(id, updateData, { new: true });
        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
