import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Message from '../models/Message.js';
import Testimonial from '../models/Testimonial.js';

export const getStats = async (req, res) => {
    try {
        const projectCount = await Project.countDocuments();
        const skillCount = await Skill.countDocuments();
        const messageCount = await Message.countDocuments();
        const testimonialCount = await Testimonial.countDocuments();

        res.status(200).json({
            projects: projectCount,
            skills: skillCount,
            messages: messageCount,
            testimonials: testimonialCount
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
