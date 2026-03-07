import ContactInfo from '../models/ContactInfo.js';

export const getContactInfo = async (req, res) => {
    try {
        const info = await ContactInfo.findOne();
        res.status(200).json(info || {});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateContactInfo = async (req, res) => {
    try {
        const info = await ContactInfo.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.status(200).json(info);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
export const deleteContactInfo = async (req, res) => {
    try {
        await ContactInfo.findOneAndDelete({});
        res.status(200).json({ message: "Contact info cleared" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
