const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema(
    {
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder', required: true, index: true },
        title: { type: String, required: true, trim: true },
        category: {
            type: String,
            enum: ['Doctor report', 'Lab result', 'Prescription', 'Imaging'],
            default: 'Doctor report'
        },
        doctor: { type: String, default: '' },
        fileUrl: { type: String, required: true },
        fileType: { type: String, default: 'PDF' },
        fileSize: { type: String, default: '' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);