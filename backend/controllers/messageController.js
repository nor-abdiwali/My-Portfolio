import Message from '../models/Message.js';

export const getMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createMessage = async (req, res) => {
    try {
        console.log('Received message request:', req.body);
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: "Name, email and message are required." });
        }

        const newMessage = new Message({ name, email, message, subject: req.body.subject || '' });
        const savedMessage = await newMessage.save();
        console.log('Message saved successfully:', savedMessage._id);
        res.status(201).json(savedMessage);
    } catch (error) {
        console.error('Error creating message:', error);
        res.status(400).json({ message: error.message });
    }
};

export const deleteMessage = async (req, res) => {
    try {
        await Message.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Message deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
