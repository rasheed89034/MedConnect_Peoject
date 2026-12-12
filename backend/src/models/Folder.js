const mongoose = require('mongoose');

const folderSchema = new mongoose.Schema(
    {
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        name: { type: String, required: true, trim: true },
        doctorName: { type: String, default: 'General / Self', trim: true },
        notes: { type: String, default: '', trim: true }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Folder', folderSchema);