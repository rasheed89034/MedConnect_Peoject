const mongoose = require('mongoose');

const accessLogSchema = new mongoose.Schema(
    {
        doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        cnicUsed: { type: String, required: true }
    },
    { timestamps: true }
);

module.exports = mongoose.model('AccessLog', accessLogSchema);