const Folder = require('../models/Folder');
const MedicalRecord = require('../models/MedicalRecord');

exports.uploadRecord = async (req, res) => {
    try {
        const { folderId } = req.params;
        const folder = await Folder.findOne({ _id: folderId, patientId: req.user.id });
        if (!folder) return res.status(404).json({ message: 'Folder not found.' });
        if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });

        const ext = (req.file.originalname.split('.').pop() || 'FILE').toUpperCase();
        const record = await MedicalRecord.create({
            patientId: req.user.id,
            folderId: folder._id,
            title: req.body.title || req.file.originalname,
            category: req.body.category || (req.file.mimetype.includes('image') ? 'Imaging' : 'Doctor report'),
            doctor: req.body.doctor || folder.doctorName,
            fileUrl: `/uploads/${req.file.filename}`,
            fileType: ext,
            fileSize: `${Math.max(1, Math.round(req.file.size / 1024))} KB`
        });

        res.status(201).json(record);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getFolderRecords = async (req, res) => {
    try {
        const records = await MedicalRecord.find({
            folderId: req.params.folderId,
            patientId: req.user.id
        }).sort({ createdAt: -1 });

        res.json(records);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteRecord = async (req, res) => {
    try {
        const deleted = await MedicalRecord.findOneAndDelete({
            _id: req.params.id,
            patientId: req.user.id
        });
        if (!deleted) return res.status(404).json({ message: 'Record not found.' });
        res.json({ message: 'Record deleted.' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};