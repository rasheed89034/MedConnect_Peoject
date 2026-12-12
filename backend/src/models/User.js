const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        passwordHash: { type: String, required: true },
        role: { type: String, enum: ['Patient', 'Doctor', 'Administrator'], default: 'Patient' },
        cnic: { type: String, required: true, unique: true, index: true }, // stored as 13 digits
        phone: { type: String, default: '' },
        whatsapp: { type: String, default: '' },
        city: { type: String, default: 'Islamabad' },
        // Doctor-specific fields
        specialty: { type: String, default: '' },
        hospital: { type: String, default: '' },
        experience: { type: String, default: '' },
        fee: { type: String, default: '' },
        status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' }
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);