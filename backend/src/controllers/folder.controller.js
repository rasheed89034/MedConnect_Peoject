const Folder = require('../models/Folder');
const MedicalRecord = require('../models/MedicalRecord');

exports.createFolder = async (req, res) => {
    try {
        const { name, doctorName, notes } = req.body;
        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Folder name is required.' });
        }

        const folder = await Folder.create({
            patientId: req.user.id,
            name: name.trim(),
            doctorName: doctorName?.trim() || 'General / Self',
            notes: notes?.trim() || ''
        });

        res.status(201).json(folder);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMyFolders = async (req, res) => {
    try {
        const folders = await Folder.find({ patientId: req.user.id }).sort({ createdAt: -1 }).lean();
        const records = await MedicalRecord.find({ patientId: req.user.id }).sort({ createdAt: -1 }).lean();

        const result = folders.map((f) => ({
            ...f,
            reports: records.filter((r) => String(r.folderId) === String(f._id))
        }));

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteFolder = async (req, res) => {
    try {
        const folder = await Folder.findOneAndDelete({ _id: req.params.id, patientId: req.user.id });
        if (!folder) return res.status(404).json({ message: 'Folder not found.' });

        await MedicalRecord.deleteMany({ folderId: folder._id, patientId: req.user.id });
        res.json({ message: 'Folder and its reports deleted.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};