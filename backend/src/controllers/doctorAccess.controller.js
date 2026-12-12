const User = require('../models/User');
const Folder = require('../models/Folder');
const MedicalRecord = require('../models/MedicalRecord');
const AccessLog = require('../models/AccessLog');

exports.getPatientByCnic = async (req, res) => {
    try {
        const digits = String(req.params.cnic || '').replace(/\D/g, '');
        if (digits.length !== 13) {
            return res.status(400).json({ message: 'Please provide a valid 13-digit CNIC.' });
        }

        const patient = await User.findOne({ cnic: digits, role: 'Patient' }).select('-passwordHash').lean();
        if (!patient) {
            return res.status(404).json({ message: 'No patient found with this CNIC number.' });
        }

        const folders = await Folder.find({ patientId: patient._id }).sort({ createdAt: -1 }).lean();
        const records = await MedicalRecord.find({ patientId: patient._id }).sort({ createdAt: -1 }).lean();

        // Log this clinical access for privacy auditing
        await AccessLog.create({
            doctorId: req.user.id,
            patientId: patient._id,
            cnicUsed: digits
        });

        const foldersWithReports = folders.map((f) => ({
            ...f,
            reports: records.filter((r) => String(r.folderId) === String(f._id))
        }));

        res.json({
            patient,
            folders: foldersWithReports
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};